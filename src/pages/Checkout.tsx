import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Banknote,
  Check,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
  Tag,
} from 'lucide-react';
import { products } from '../data/products';
import { useStore } from '../context/StoreContext';
import { img } from '../lib/images';
import { formatDate, formatINR, minDeliveryDate, orderRef } from '../lib/format';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { studioTimeSlots } from '../data/studio';
import { EASE } from '../components/Reveal';
import { usePageTitle } from '../lib/usePageTitle';

interface FormState {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  date: string;
  slot: string;
  notes: string;
  payment: string;
  terms: boolean;
}

interface OrderSnapshot {
  id: string;
  total: number;
  subtotal: number;
  discount: number;
  delivery: number;
  name: string;
  email: string;
  date: string;
  slot: string;
  lines: { name: string; size: string; flavour: string; qty: number; price: number }[];
}

const paymentMethods = [
  { id: 'upi', label: 'UPI', note: 'GPay, PhonePe, Paytm', icon: Smartphone },
  { id: 'card', label: 'Card', note: 'Visa, Mastercard, Amex', icon: CreditCard },
  { id: 'cod', label: 'Cash on delivery', note: 'Pay when your cake arrives', icon: Banknote },
];

export function Checkout() {
  usePageTitle('Checkout');
  const { cart, subtotal, deliveryFee, total, linePrice, clearCart } = useStore();
  const minDate = minDeliveryDate(3);

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Mumbai',
    pincode: '',
    date: minDate,
    slot: studioTimeSlots[0],
    notes: '',
    payment: 'upi',
    terms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<OrderSnapshot | null>(null);

  const lines = cart
    .map((line) => ({ line, product: products.find((p) => p.id === line.productId) }))
    .filter((entry) => Boolean(entry.product));

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);

  const update = (key: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'SWEET10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('That code isn’t valid. Try SWEET10.');
      setPromoApplied(false);
    }
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = 'Please share your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (form.phone.replace(/\D/g, '').length !== 10) next.phone = 'Please enter a 10-digit mobile number.';
    if (form.address.trim().length < 8) next.address = 'Please add a delivery address.';
    if (!form.city.trim()) next.city = 'Please add your city.';
    if (!/^\d{6}$/.test(form.pincode)) next.pincode = 'Please enter a 6-digit pincode.';
    if (!form.date) next.date = 'Please choose a delivery date.';
    if (!form.terms) next.terms = 'Please accept the order terms.';
    setErrors(next);
    if (Object.keys(next).length > 0) {
      window.setTimeout(() => {
        const el = document.querySelector<HTMLElement>('.checkout [aria-invalid="true"]');
        el?.focus();
      }, 60);
      return false;
    }
    return true;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const snapshot: OrderSnapshot = {
      id: orderRef('ATT'),
      total: grandTotal,
      subtotal,
      discount,
      delivery: deliveryFee,
      name: form.name.trim(),
      email: form.email.trim(),
      date: form.date,
      slot: form.slot,
      lines: lines
        .filter(({ product }) => Boolean(product))
        .map(({ line, product }) => ({
          name: product!.name,
          size: line.size,
          flavour: line.flavour,
          qty: line.qty,
          price: linePrice(line),
        })),
    };
    window.setTimeout(() => {
      setOrder(snapshot);
      clearCart();
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  if (order) {
    return (
      <div className="checkout-success container">
        <motion.span
          className="checkout-success__icon"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        >
          <Check size={30} strokeWidth={1.4} />
        </motion.span>
        <Reveal>
          <span className="eyebrow">Order confirmed · {order.id}</span>
        </Reveal>
        <SplitText
          as="h1"
          className="checkout-success__title"
          text={`Thank you, *${order.name.split(' ')[0]}*.`}
          delay={0.1}
        />
        <p className="checkout-success__lede">
          Your cakes are in the book. A confirmation is on its way to <strong>{order.email}</strong>, and we&rsquo;ll
          be in touch to confirm the details.
        </p>

        <div className="checkout-success__card">
          <div className="checkout-success__row">
            <span>Order reference</span>
            <strong>{order.id}</strong>
          </div>
          <div className="checkout-success__row">
            <span>Delivery</span>
            <strong>
              {formatDate(order.date)} · {order.slot}
            </strong>
          </div>
          <div className="checkout-success__items">
            {order.lines.map((line, i) => (
              <div key={`${line.name}-${i}`} className="checkout-success__item">
                <span>
                  {line.name} <em>{line.size} · {line.flavour}</em>
                </span>
                <span>×{line.qty}</span>
                <span>{formatINR(line.price * line.qty)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-success__row">
            <span>Subtotal</span>
            <strong>{formatINR(order.subtotal)}</strong>
          </div>
          {order.discount > 0 && (
            <div className="checkout-success__row">
              <span>Promo discount</span>
              <strong>−{formatINR(order.discount)}</strong>
            </div>
          )}
          <div className="checkout-success__row">
            <span>Delivery</span>
            <strong>{order.delivery === 0 ? 'Complimentary' : formatINR(order.delivery)}</strong>
          </div>
          <div className="checkout-success__row checkout-success__row--total">
            <span>Total</span>
            <strong>{formatINR(order.total)}</strong>
          </div>
        </div>

        <div className="checkout-success__actions">
          <Link to="/shop" className="btn btn--dark">
            Back to the collection <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
          <Link to="/studio" className="btn btn--ghost">
            Design a custom cake
          </Link>
        </div>
        <p className="checkout-success__fine">This is a front-end demonstration — no payment has been processed.</p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="checkout-empty container">
        <h1>Nothing to check out, yet.</h1>
        <p>Your bag is empty. Add a cake (or two) and come back.</p>
        <Link to="/shop" className="btn btn--dark">
          Explore the collection <ArrowUpRight size={16} strokeWidth={1.5} />
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <section className="page-head page-head--compact">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Almost there</span>
          </Reveal>
          <SplitText as="h1" className="page-head__title page-head__title--sm" text="Checkout." />
        </div>
      </section>

      <div className="container checkout__grid">
        <form className="checkout-form" onSubmit={submit} noValidate>
          <section className="checkout-section">
            <header className="checkout-section__head">
              <span className="checkout-section__num">01</span>
              <h2>Contact</h2>
              <span className="checkout-section__note">So we know who the cake is for</span>
            </header>
            <div className="field-grid">
              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="co-name">Full name</label>
                <input
                  id="co-name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="name"
                  placeholder="Aboli Deshpande"
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
              <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                <label htmlFor="co-phone">Mobile</label>
                <input
                  id="co-phone"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="98765 43210"
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
              <div className={`field field--full ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="co-email">Email</label>
                <input
                  id="co-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>
          </section>

          <section className="checkout-section">
            <header className="checkout-section__head">
              <span className="checkout-section__num">02</span>
              <h2>Delivery</h2>
              <span className="checkout-section__note">We hand-deliver within Mumbai &amp; Pune</span>
            </header>
            <div className="field-grid">
              <div className={`field field--full ${errors.address ? 'has-error' : ''}`}>
                <label htmlFor="co-address">Address</label>
                <input
                  id="co-address"
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  autoComplete="street-address"
                  placeholder="Flat / house, street, landmark"
                />
                {errors.address && <span className="field-error">{errors.address}</span>}
              </div>
              <div className={`field ${errors.city ? 'has-error' : ''}`}>
                <label htmlFor="co-city">City</label>
                <input
                  id="co-city"
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                  aria-invalid={Boolean(errors.city)}
                  autoComplete="address-level2"
                />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </div>
              <div className={`field ${errors.pincode ? 'has-error' : ''}`}>
                <label htmlFor="co-pincode">Pincode</label>
                <input
                  id="co-pincode"
                  value={form.pincode}
                  onChange={(e) => update('pincode', e.target.value)}
                  aria-invalid={Boolean(errors.pincode)}
                  autoComplete="postal-code"
                  inputMode="numeric"
                  placeholder="400050"
                />
                {errors.pincode && <span className="field-error">{errors.pincode}</span>}
              </div>
              <div className={`field ${errors.date ? 'has-error' : ''}`}>
                <label htmlFor="co-date">Preferred delivery date</label>
                <input
                  id="co-date"
                  type="date"
                  min={minDate}
                  value={form.date}
                  onChange={(e) => update('date', e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                />
                {errors.date && <span className="field-error">{errors.date}</span>}
              </div>
              <div className="field">
                <label htmlFor="co-slot">Time slot</label>
                <select id="co-slot" value={form.slot} onChange={(e) => update('slot', e.target.value)}>
                  {studioTimeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="co-notes">Notes for the atelier <span>(optional)</span></label>
                <textarea
                  id="co-notes"
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                  rows={3}
                  placeholder="Eggless, message on the cake, allergies, gate code…"
                />
              </div>
            </div>
          </section>

          <section className="checkout-section">
            <header className="checkout-section__head">
              <span className="checkout-section__num">03</span>
              <h2>Payment</h2>
              <span className="checkout-section__note">Secure &amp; encrypted</span>
            </header>
            <div className="payment-options">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={`payment-option ${form.payment === method.id ? 'is-active' : ''}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={form.payment === method.id}
                    onChange={() => update('payment', method.id)}
                  />
                  <span className="payment-option__icon">
                    <method.icon size={17} strokeWidth={1.4} />
                  </span>
                  <span className="payment-option__text">
                    <span>{method.label}</span>
                    <span>{method.note}</span>
                  </span>
                  <span className="payment-option__dot" />
                </label>
              ))}
            </div>
            <p className="checkout-secure">
              <Lock size={13} strokeWidth={1.4} /> Demo checkout — no payment will be processed.
            </p>
          </section>

          <label className={`checkout-terms ${errors.terms ? 'has-error' : ''}`}>
            <input
              type="checkbox"
              checked={form.terms}
              onChange={(e) => update('terms', e.target.checked)}
              aria-invalid={Boolean(errors.terms)}
            />
            <span>
              I understand cakes are made to order and need 3–5 days&rsquo; notice. I agree to the order terms and
              cancellation policy.
            </span>
          </label>
          {errors.terms && <span className="field-error">{errors.terms}</span>}

          <button type="submit" className="btn btn--dark btn--full checkout-submit" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner" aria-hidden="true" /> Placing your order…
              </>
            ) : (
              <>
                Place order — {formatINR(grandTotal)} <ArrowUpRight size={16} strokeWidth={1.5} />
              </>
            )}
          </button>
          <p className="checkout-form__fine">
            <ShieldCheck size={13} strokeWidth={1.4} /> Your details are kept private. Delivery charges confirmed
            after order.
          </p>
        </form>

        <aside className="checkout-summary">
          <div className="checkout-summary__inner">
            <span className="eyebrow">Your order</span>
            <div className="checkout-summary__lines">
              {lines.map(({ line, product }) => {
                if (!product) return null;
                return (
                  <div className="checkout-item" key={line.key}>
                    <div className="checkout-item__media">
                      <img src={img(product.image, 200)} alt={product.name} loading="lazy" />
                      <span className="checkout-item__qty">{line.qty}</span>
                    </div>
                    <div className="checkout-item__body">
                      <span className="checkout-item__name">{product.name}</span>
                      <span className="checkout-item__meta">
                        {line.size} · {line.flavour}
                      </span>
                    </div>
                    <span className="checkout-item__price">{formatINR(linePrice(line) * line.qty)}</span>
                  </div>
                );
              })}
            </div>

            <div className="promo">
              <div className="promo__field">
                <Tag size={14} strokeWidth={1.4} />
                <input
                  value={promo}
                  onChange={(e) => {
                    setPromo(e.target.value);
                    setPromoError('');
                  }}
                  placeholder="Promo code"
                  aria-label="Promo code"
                  disabled={promoApplied}
                />
                <button type="button" onClick={applyPromo} disabled={promoApplied}>
                  {promoApplied ? 'Applied' : 'Apply'}
                </button>
              </div>
              {promoApplied && <p className="promo__success">SWEET10 applied — 10% off your cakes.</p>}
              {promoError && <p className="field-error">{promoError}</p>}
            </div>

            <div className="checkout-summary__rows">
              <div>
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div>
                  <span>Discount</span>
                  <span>−{formatINR(discount)}</span>
                </div>
              )}
              <div>
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'Complimentary' : formatINR(deliveryFee)}</span>
              </div>
            </div>
            <div className="checkout-summary__total">
              <span>Total</span>
              <span>{formatINR(grandTotal)}</span>
            </div>
            <div className="checkout-summary__assure">
              <span><ShieldCheck size={13} strokeWidth={1.4} /> Made fresh to order</span>
              <span><Check size={13} strokeWidth={1.4} /> Hand-delivered</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

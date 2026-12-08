const BASE = 'https://images.unsplash.com/photo-';

export function img(id: string, width = 1200, height?: number): string {
  const params = new URLSearchParams({
    auto: 'format',
    fit: 'crop',
    q: '80',
    w: String(width),
  });
  if (height) params.set('h', String(height));
  return `${BASE}${id}?${params.toString()}`;
}

export function srcSet(id: string, widths: number[] = [480, 800, 1200, 1600]): string {
  return widths.map((w) => `${img(id, w)} ${w}w`).join(', ');
}

export const imageIds = {
  heroCake: '1535254973040-607b474cb50d',
  berryTier: '1535141192574-5d4897c12636',
  raspberrySlice: '1565958011703-44f9829ba187',
  pinkScoop: '1621303837174-89787a7d4729',
  lemonTart: '1519915028121-7d3463d20b13',
  pinkCupcake: '1599785209707-a456fc1337bb',
  whiteCupcakes: '1519869325930-281384150729',
  redVelvet: '1614707267537-b85aaf00c4b7',
  chocolateDrip: '1578985545062-69928b1d9587',
  blackForest: '1606890737304-57a1ca8a5b62',
  tiramisu: '1571115177098-24ec42ed204d',
  brownies: '1606313564200-e75d5e30476c',
  cookiesCream: '1557925923-cd4648e211a0',
  piping: '1586985289688-ca3cf47d3e6e',
  kneading: '1517686469429-8bdb88b9f907',
  bakery: '1568254183919-78a4f43a2877',
  mintCupcakes: '1486427944299-d1955d23e34d',
  orangeCake: '1542826438-bd32f43d626f',
} as const;

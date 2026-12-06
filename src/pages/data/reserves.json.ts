// Hand-kept reserves until GoatBot publishes its own file (see src/data/reserves.ts).
import { manualReserves } from '../../data/reserves';
import { json } from '../../data/publicData';

export const GET = () => json(manualReserves);

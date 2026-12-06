// Made-up reserves for /raid-team/reserves?sample.
import { sampleReserves } from '../../data/reservesSample';
import { json } from '../../data/publicData';

export const GET = () => json(sampleReserves);

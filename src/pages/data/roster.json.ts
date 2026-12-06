import { rosterPayload, json } from '../../data/publicData';

export const GET = () => json(rosterPayload());

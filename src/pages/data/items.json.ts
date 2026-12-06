import { itemsPayload, json } from '../../data/publicData';

export const GET = () => json(itemsPayload());

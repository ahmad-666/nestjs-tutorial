import { type Request } from 'express';
import { type Payload } from './auth.interface.ts';

declare global {
  namespace Express {
    interface Request {
      user: Payload;
    }
  }
}

export {};

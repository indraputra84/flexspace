import { Elysia } from 'elysia';
import { jwtVerify, SignJWT } from 'jose';
import { authController } from '../controllers/authController';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-flexspace');

export async function signToken(payload: Record<string, any>) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch (err) {
    return null;
  }
}

export const auth = new Elysia({ name: 'auth-middleware' })
  .derive({ as: 'global' }, async ({ headers }) => {
    const authorization = headers['authorization'] || headers['Authorization'];
    if (!authorization || !authorization.toLowerCase().startsWith('bearer ')) {
      return { user: null };
    }
    const token = authorization.substring(7).trim();
    const payload = await verifyToken(token);
    if (!payload || typeof payload.sub !== 'string') {
      return { user: null };
    }
    const user = await authController.getUserById(payload.sub);
    return { user };
  });

export const requireAuth = ({ user, set }: any) => {
  if (!user) {
    set.status = 401;
    return { error: 'Unauthorized' };
  }
};

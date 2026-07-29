import { Elysia, t } from 'elysia';
import { jwt } from '@elysiajs/jwt';
import { authController } from '../controllers/authController';

export const authRoutes = new Elysia({ prefix: '/auth' })
  .use(
    jwt({
      name: 'jwt',
      secret: process.env.JWT_SECRET || 'super-secret-key-flexspace'
    })
  )
  .post('/request-otp', async ({ body }) => {
    // In a real app, send SMS here. For now, just return success.
    return { success: true, message: 'OTP sent successfully' };
  }, {
    body: t.Object({
      phoneNumber: t.String()
    })
  })
  .post('/verify-otp', async ({ body, jwt, set }) => {
    const { phoneNumber, otp } = body;
    
    if (otp !== '808080') {
      set.status = 400;
      return { success: false, error: 'Invalid OTP' };
    }

    let user = await authController.getUserByPhone(phoneNumber);
    if (!user) {
      user = await authController.createUserFromPhone(phoneNumber);
    }

    const token = await jwt.sign({ sub: user.id });
    
    return { success: true, token, user };
  }, {
    body: t.Object({
      phoneNumber: t.String(),
      otp: t.String()
    })
  })
  // Protected routes below
  .derive(async ({ jwt, headers: { authorization }, set }) => {
    if (!authorization?.startsWith('Bearer ')) {
      return { user: null };
    }
    const token = authorization.slice(7);
    const payload = await jwt.verify(token);
    if (!payload || typeof payload.sub !== 'string') {
      return { user: null };
    }
    const user = await authController.getUserById(payload.sub);
    return { user };
  })
  .get('/profile', async ({ user, set }) => {
    if (!user) {
      set.status = 401;
      return { error: 'Unauthorized' };
    }
    return user;
  })
  .put('/profile', async ({ user, body, set }) => {
    if (!user) {
      set.status = 401;
      return { error: 'Unauthorized' };
    }
    const updatedUser = await authController.updateUserProfile(user.id, body);
    return updatedUser;
  }, {
    body: t.Object({
      name: t.Optional(t.String()),
      email: t.Optional(t.String()),
      preferredLanguage: t.Optional(t.String()),
      location: t.Optional(t.String())
    })
  });

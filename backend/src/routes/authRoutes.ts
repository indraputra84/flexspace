import { Elysia, t } from 'elysia';
import { authController } from '../controllers/authController';
import { auth, requireAuth, signToken } from '../middleware/auth';

export const authRoutes = new Elysia({ prefix: '/auth' })
  .use(auth)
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

    const token = await signToken({ sub: user.id });
    
    return { success: true, token, user };
  }, {
    body: t.Object({
      phoneNumber: t.String(),
      otp: t.String()
    })
  })
  // Protected routes below
  .get('/profile', async ({ user, set }) => {
    if (!user) {
      set.status = 401;
      return { error: 'Unauthorized' };
    }
    return user;
  }, { beforeHandle: requireAuth, detail: { security: [{ bearerAuth: [] }] } })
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
    }),
    beforeHandle: requireAuth,
    detail: { security: [{ bearerAuth: [] }] }
  });

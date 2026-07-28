import { Elysia, t } from 'elysia';
import { userController } from '../controllers/userController';

export const userRoutes = new Elysia({ prefix: '/users' })
  .get('/', async () => {
    return await userController.getAllUsers();
  })
  .get('/:id', async ({ params: { id }, set }) => {
    const user = await userController.getUserById(id);
    if (!user) {
      set.status = 404;
      return { error: 'User not found' };
    }
    return user;
  })
  .post('/', async ({ body }) => {
    return await userController.createUser(body);
  }, {
    body: t.Object({
      name: t.String(),
      phoneNumber: t.String(),
      email: t.Optional(t.String({ format: 'email' }))
    })
  });

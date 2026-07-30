import { Elysia, t } from 'elysia';
import { transactionController } from '../controllers/transactionController';
import { auth, requireAuth } from '../middleware/auth';

export const transactionRoutes = new Elysia({ prefix: '/transactions' })
  .use(auth)
  .get('/', async () => {
    return await transactionController.getAllTransactions();
  })
  .get('/user/:userId', async ({ params: { userId } }) => {
    return await transactionController.getTransactionsByUserId(userId);
  }, { beforeHandle: requireAuth, detail: { security: [{ bearerAuth: [] }] } })
  .put('/:id/cancel', async ({ params: { id }, set }) => {
    try {
      const result = await transactionController.cancelTransaction(id);
      if (!result) {
        set.status = 404;
        return { error: 'Transaction not found' };
      }
      return result;
    } catch (err: any) {
      console.error(err); set.status = 400;
      return { error: err.message };
    }
  }, { beforeHandle: requireAuth, detail: { security: [{ bearerAuth: [] }] } })
  .post('/', async ({ body, set }) => {
    try {
      return await transactionController.createTransaction(body);
    } catch (err: any) {
      console.error(err); set.status = 400;
      return { error: err.message };
    }
  }, {
    body: t.Object({
      userId: t.String(),
      buildingId: t.Optional(t.String()),
      roomId: t.Optional(t.String()),
      startDate: t.String(),
      endDate: t.String(),
      totalPrice: t.Number(),
      type: t.Optional(t.String()),
      companyName: t.Optional(t.String()),
      employeeCount: t.Optional(t.String()),
      requestType: t.Optional(t.String()),
      additionalNotes: t.Optional(t.String())
    }),
    beforeHandle: requireAuth,
    detail: { security: [{ bearerAuth: [] }] }
  })
  .get('/:id', async ({ params: { id }, set }) => {
    const transaction = await transactionController.getTransactionById(id);
    if (!transaction) {
      set.status = 404;
      return { error: 'Transaction not found' };
    }
    return transaction;
  });

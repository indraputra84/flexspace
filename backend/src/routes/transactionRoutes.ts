import { Elysia, t } from 'elysia';
import { transactionController } from '../controllers/transactionController';

export const transactionRoutes = new Elysia({ prefix: '/transactions' })
  .get('/', async () => {
    return await transactionController.getAllTransactions();
  })
  .get('/:id', async ({ params: { id }, set }) => {
    const transaction = await transactionController.getTransactionById(id);
    if (!transaction) {
      set.status = 404;
      return { error: 'Transaction not found' };
    }
    return transaction;
  })
  .post('/', async ({ body, set }) => {
    try {
      return await transactionController.createTransaction(body);
    } catch (err: any) {
      set.status = 400;
      return { error: err.message };
    }
  }, {
    body: t.Object({
      userId: t.String(),
      buildingId: t.Optional(t.String()),
      roomId: t.Optional(t.String()),
      startDate: t.String(),
      endDate: t.String(),
      totalPrice: t.Number()
    })
  });

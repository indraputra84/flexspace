import { Elysia } from 'elysia';
import { transactionRoutes } from './src/routes/transactionRoutes';

const app = new Elysia().use(transactionRoutes).listen(3002);
console.log("Listening on 3002");

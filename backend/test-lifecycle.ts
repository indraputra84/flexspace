import { Elysia } from 'elysia';

const auth = new Elysia()
  .derive(() => {
    console.log("running derive");
    return { user: "hello" };
  });

const requireAuth = ({ user }: any) => {
  console.log("running beforeHandle, user:", user);
};

new Elysia()
  .use(auth)
  .get('/', () => "ok", { beforeHandle: requireAuth })
  .listen(3003);

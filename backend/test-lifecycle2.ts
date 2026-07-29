import { Elysia } from 'elysia';

const auth = new Elysia()
  .derive(() => {
    console.log("running derive");
    return { user: "hello" };
  });

new Elysia()
  .use(auth)
  .get('/', () => "ok", { beforeHandle: ({ user }) => { console.log("user:", user); } })
  .listen(3004);

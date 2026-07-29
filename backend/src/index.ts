import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { cors } from "@elysiajs/cors";
import { userRoutes } from "./routes/userRoutes";
import { buildingRoutes } from "./routes/buildingRoutes";
import { roomRoutes } from "./routes/roomRoutes";
import { transactionRoutes } from "./routes/transactionRoutes";
import { authRoutes } from "./routes/authRoutes";
import { rateLimiter } from "./middleware/rateLimit";
import { auth } from "./middleware/auth";

export const app = new Elysia()
  .use(cors())
  .use(rateLimiter)
  .use(auth)
  .use(swagger({
    documentation: {
      info: {
        title: 'Flexspace API Documentation',
        version: '1.0.0'
      },
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT'
          }
        }
      }
    }
  }))
  .get("/", () => "Welcome to Flexspace API")
  .use(authRoutes)
  .use(userRoutes)
  .use(buildingRoutes)
  .use(roomRoutes)
  .use(transactionRoutes);

// Start the server if this file is run directly (not imported)
if (import.meta.main) {
  app.listen(3000, () => {
    console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
    console.log(`📚 Swagger documentation is available at http://${app.server?.hostname}:${app.server?.port}/swagger`);
  });
}

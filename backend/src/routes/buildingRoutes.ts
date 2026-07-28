import { Elysia, t } from 'elysia';
import { buildingController } from '../controllers/buildingController';

export const buildingRoutes = new Elysia({ prefix: '/buildings' })
  .get('/', async () => {
    return await buildingController.getAllBuildings();
  })
  .get('/:id', async ({ params: { id }, set }) => {
    const building = await buildingController.getBuildingById(id);
    if (!building) {
      set.status = 404;
      return { error: 'Building not found' };
    }
    return building;
  })
  .post('/', async ({ body }) => {
    return await buildingController.createBuilding(body);
  }, {
    body: t.Object({
      name: t.String(),
      location: t.String(),
      description: t.Optional(t.String()),
      category: t.Optional(t.String()),
      pricePerDay: t.Number(),
      images: t.Optional(t.Array(t.String()))
    })
  });

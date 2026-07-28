import { Elysia, t } from 'elysia';
import { roomController } from '../controllers/roomController';

export const roomRoutes = new Elysia({ prefix: '/rooms' })
  .get('/', async () => {
    return await roomController.getAllRooms();
  })
  .get('/:id', async ({ params: { id }, set }) => {
    const room = await roomController.getRoomById(id);
    if (!room) {
      set.status = 404;
      return { error: 'Room not found' };
    }
    return room;
  })
  .post('/', async ({ body }) => {
    return await roomController.createRoom(body);
  }, {
    body: t.Object({
      buildingId: t.String(),
      name: t.String(),
      capacity: t.Number(),
      pricePerDay: t.Number(),
      images: t.Optional(t.Array(t.String())),
      description: t.Optional(t.String()),
      maxBookHours: t.Optional(t.Number()),
      minBookHours: t.Optional(t.Number()),
      operatingHours: t.Optional(t.String()),
      facilities: t.Optional(t.Array(t.String()))
    })
  });

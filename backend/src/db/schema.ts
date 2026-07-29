import { text, integer, timestamp, varchar, pgSchema, uuid } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Define the custom schema
export const flexspaceSchema = pgSchema('flexspace');

export const users = flexspaceSchema.table('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }), // Made nullable
  phoneNumber: varchar('phone_number', { length: 50 }).notNull().unique(),
  email: varchar('email', { length: 255 }).unique(),
  preferredLanguage: varchar('preferred_language', { length: 50 }).default('English'),
  location: varchar('location', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const buildings = flexspaceSchema.table('buildings', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  location: text('location').notNull(),
  description: text('description'),
  category: varchar('category', { length: 100 }),
  pricePerDay: integer('price_per_day').notNull(),
  pricePerMonth: integer('price_per_month'),
  contractPeriod: varchar('contract_period', { length: 50 }),
  images: text('images').array(),
  size: varchar('size', { length: 50 }),
  capacity: varchar('capacity', { length: 50 }),
  operatingHours: varchar('operating_hours', { length: 100 }),
  facilities: text('facilities').array(),
  services: text('services').array(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const rooms = flexspaceSchema.table('rooms', {
  id: uuid('id').defaultRandom().primaryKey(),
  buildingId: uuid('building_id').notNull().references(() => buildings.id),
  name: varchar('name', { length: 255 }).notNull(),
  capacity: integer('capacity').notNull(),
  pricePerDay: integer('price_per_day').notNull(),
  images: text('images').array(),
  description: text('description'),
  maxBookHours: integer('max_book_hours'),
  minBookHours: integer('min_book_hours'),
  operatingHours: varchar('operating_hours', { length: 100 }),
  facilities: text('facilities').array(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const transactions = flexspaceSchema.table('transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id),
  // Can be null if booking a room instead
  buildingId: uuid('building_id').references(() => buildings.id),
  // Can be null if booking a building instead
  roomId: uuid('room_id').references(() => rooms.id),
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date').notNull(),
  totalPrice: integer('total_price').notNull(),
  status: varchar('status', { length: 50 }).notNull().default('active'), // active, past, canceled
  type: varchar('type', { length: 50 }).notNull().default('booking'), // booking, inquiry
  companyName: varchar('company_name', { length: 255 }),
  employeeCount: varchar('employee_count', { length: 50 }),
  requestType: varchar('request_type', { length: 255 }),
  additionalNotes: text('additional_notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const buildingsRelations = relations(buildings, ({ many }) => ({
  rooms: many(rooms),
  transactions: many(transactions),
}));

export const roomsRelations = relations(rooms, ({ one, many }) => ({
  building: one(buildings, {
    fields: [rooms.buildingId],
    references: [buildings.id],
  }),
  transactions: many(transactions),
}));

export const usersRelations = relations(users, ({ many }) => ({
  transactions: many(transactions),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  user: one(users, {
    fields: [transactions.userId],
    references: [users.id],
  }),
  building: one(buildings, {
    fields: [transactions.buildingId],
    references: [buildings.id],
  }),
  room: one(rooms, {
    fields: [transactions.roomId],
    references: [rooms.id],
  }),
}));

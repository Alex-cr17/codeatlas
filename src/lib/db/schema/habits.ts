import { pgTable, uuid, text, timestamp, boolean, integer, varchar } from 'drizzle-orm/pg-core';
import { tenants } from './tenants';

export const habits = pgTable('habits', {
  id: uuid('id').primaryKey().defaultRandom(),
  tenantId: uuid('tenant_id')
    .notNull()
    .references(() => tenants.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  targetPerDay: integer('target_per_day').notNull().default(1),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

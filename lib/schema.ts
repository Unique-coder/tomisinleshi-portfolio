import { pgTable, uuid, text, timestamp, integer } from 'drizzle-orm/pg-core';

export const books = pgTable('books', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  author: text('author'),
  category: text('category').notNull(), // 'mindset' | 'fiction'
  status: text('status').notNull(),     // 'read' | 'reading' | 'to_read'
  targetYear: integer('target_year'),   // e.g. 2027 for the yearly reading list
  createdAt: timestamp('created_at').defaultNow(),
});

export type Book = typeof books.$inferSelect;

import { mysqlTable, int, varchar, text } from 'drizzle-orm/mysql-core';

export const feedbacks = mysqlTable('feedbacks', {
    id: int('id').primaryKey().autoincrement(),
    organization: varchar({ length: 1000 }).notNull(),
    feedback: text().notNull(),
});
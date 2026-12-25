import type { Metadata } from 'next';
import { SITE_URL } from '../../../lib/site';
import BookshelfClient from '@/components/BookshelfClient';
import type { Book } from '../../../lib/schema';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Bookshelf \u2014 Tomisin Leshi',
  description: 'Books Tomisin Leshi has read and intends to read \u2014 across mindset, fiction, and finance.',
  alternates: { canonical: `${SITE_URL}/bookshelf` },
};

async function getBooks(): Promise<Book[]> {
  try {
    const { db } = await import('../../../lib/db');
    const { books } = await import('../../../lib/schema');
    const { asc } = await import('drizzle-orm');
    return await db.select().from(books).orderBy(asc(books.title));
  } catch (error) {
    console.error('Failed to fetch books:', error);
    return [];
  }
}

export default async function BookshelfPage() {
  const books = await getBooks();
  const finished = books.filter((b) => b.status === 'read').length;
  const queued = books.filter((b) => b.status === 'to_read').length;

  return (
    <div>
      {/* Header */}
      <h1 className="text-[1.5rem] font-normal text-[var(--text)] mb-1">
        Bookshelf
      </h1>
      <p className="text-[15px] text-[var(--muted)] mb-1">
        {finished} finished. {queued} queued. Reading is how I build the model.
      </p>
      <p className="text-[15px] text-[var(--muted)] mb-8">
        Books I&apos;ve read, and books I intend to.
      </p>

      <BookshelfClient books={books} />
    </div>
  );
}

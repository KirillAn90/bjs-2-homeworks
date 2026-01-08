import * as express from 'express';
import container from '../container';
import { BooksRepository } from '../classes/BooksRepository';
import { Request, Response, NextFunction } from 'express';
import { Book } from '../interfaces/Book';

const router = express.Router();

router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const bookId = parseInt(req.params.id, 10);
    if (isNaN(bookId)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const book = await repo.getBook(bookId);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const books = await repo.getBooks();
    res.json(books);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const newBook: Book = req.body;
    repo.createBook(newBook);
    res.status(201).json(newBook);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const bookId = parseInt(req.params.id, 10);
    if (isNaN(bookId)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const updatedBook: Book = req.body;
    repo.updateBook(bookId, updatedBook);
    res.json({ message: 'Book updated successfully' });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const bookId = parseInt(req.params.id, 10);
    if (isNaN(bookId)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    repo.deleteBook(bookId);
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;

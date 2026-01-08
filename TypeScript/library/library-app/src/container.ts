import { Container } from 'inversify';
import 'reflect-metadata';
import { BooksRepository } from './classes/BooksRepository';
import booksRouter from './routes/books';

const container = new Container();

container.bind(BooksRepository).toSelf();

export default container;

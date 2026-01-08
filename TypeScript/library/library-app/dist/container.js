import { Container } from 'inversify';
import 'reflect-metadata';
import { BooksRepository } from './classes/BooksRepository';
const container = new Container();
container.bind(BooksRepository).toSelf();
export default container;
//# sourceMappingURL=container.js.map
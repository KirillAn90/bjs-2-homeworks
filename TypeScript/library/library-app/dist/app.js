import express from 'express';
import booksRouter from './routes/books';
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use('/books', booksRouter);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
export default app;
//# sourceMappingURL=app.js.map
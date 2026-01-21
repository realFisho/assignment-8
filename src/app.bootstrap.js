import { NODE_ENV, port } from '../config/config.service.js';
import { connectDB } from './DB/connection.db.js';
import { authRouter, userRouter, booksRouter, collectionRouter, logsRouter } from './modules/index.js';
import express from 'express';

async function bootstrap() {
    const app = express();

    app.use(express.json());

    await connectDB();

    app.get('/', (req, res) => res.send('Hello World!'));

    // Routes
    app.use('/auth', authRouter);
    app.use('/user', userRouter);
    app.use('/books', booksRouter);
    app.use('/collection', collectionRouter);
    app.use('/logs', logsRouter);

   // 404 handler — must be AFTER all routes
app.use((req, res) => {
  res.status(404).json({ message: "Invalid application routing" });
});


    // Error handling
    app.use((error, req, res, next) => {
        const status = error.cause?.status ?? 500;
        return res.status(status).json({
            error_message: status === 500 ? 'something went wrong' : error.message ?? 'something went wrong',
            stack: NODE_ENV === "development" ? error.stack : undefined
        });
    });

    app.listen(port, () => console.log(`App listening on port ${port}!`));
}

export default bootstrap;

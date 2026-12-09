import 'dotenv/config';
import express from 'express';
import connection from './db/connection.js';
import userRoutes from './routes/userRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import cors from 'cors';

connection
    .then(() => console.log('Connected to database successfully'))
    .catch((e) => console.log(e))

const PORT = process.env.PORT || 3001;
const app = express();

app.use(express.json());
const allowedOrigin = (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/+$/,"");
app.use(
    cors({
        origin:allowedOrigin,
        credentials:true,
    })
)

app.use('/api', userRoutes);
app.use('/api',projectRoutes);
app.use('/api',taskRoutes);

app.listen(PORT, () => {
    console.log(` Now listening on localhost:${PORT}`)
});


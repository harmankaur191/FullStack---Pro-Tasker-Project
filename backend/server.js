import 'dotenv/config';
import express from 'express';
import connection from './db/connection.js';

connection
    .then(() => console.log('Connected to database successfully'))
    .catch((e) => console.log(e))

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.listen(PORT, () => {
    console.log(` Now listening on localhost:${PORT}`)
});


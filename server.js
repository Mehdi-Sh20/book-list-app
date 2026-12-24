
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import booksRouters from './routes/books.js';


const app = express();

app.use(bodyParser.json());

app.use(cors ({
    origin: 'http://127.0.0.1:5500',             
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],
}));

app.use('/api', booksRouters);

app.listen(process.env.PORT || 3000, () => {       
    console.log("Server running...");
    console.log("DB_SERVER:", process.env.DB_SERVER); 
});

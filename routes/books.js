
// should contain 4 routes:
// GET     /books
// POST    /books
// PUT     /books
// DELETE  /books/:id

import express, { response } from 'express';
import { getConnection } from '../data/db.js';
import sql from 'mssql';


const router = express.Router();

router.get('/books', async (request, response) => {

    try{
        const pool = await getConnection();
        const result = await pool.request().query(
            "SELECT Id, BookName FROM tblBookList"
        );

        response.json(result.recordset);
    }
    catch(error) {
        response.status(500).send(error.message);
    }
});


router.post('/books', async (request, response) => {

    try{
        const { bookName } = request.body;

        const pool = await getConnection();
        const result = await pool.request()
            .input('bookName', sql.NVarChar, bookName)
            .query(`INSERT INTO tblBookList (BookName)
                    OUTPUT INSERTED.Id, INSERTED.BookName
                    VALUES (@bookName) 
            `);

            response.json(result.recordset[0]);
    }
    catch(error) {
        console.log(error);
        response.status(500).send(error.message);
    }
});


router.delete('/books/:id', async (request, response) => {

    try {
        const { id } = request.params;

        const pool = await getConnection();

        await pool.request()
            .input('id', sql.Int, id)
            .query("DELETE FROM tblBookList WHERE Id = @id");

        response.json({ message: "Book deleted successfully" });

    } 
    catch (error) {
        console.error(error);
        response.status(500).json({ error: error.message });
    }
});

router.put('/books/:id', async (request, response) => {

    try {
        const { id } = request.params;
        const { bookName } = request.body;

        if (!bookName || bookName.trim() === "") {
            return response.status(400).json({ error: "Book name cannot be empty" });
        }

        const pool = await getConnection();

        await pool.request()
            .input('id', sql.Int, id)
            .input('bookName', sql.NVarChar, bookName)
            .query(`UPDATE tblBookList
                    SET BookName = @bookName
                    WHERE Id = @id
            `);

        response.json({
            message: "Book updated successfully",
            Id: id,
            BookName: bookName
        });

    } 
    catch (error) {
        console.error(error);
        response.status(500).json({ error: error.message });
    }
});


export default router;

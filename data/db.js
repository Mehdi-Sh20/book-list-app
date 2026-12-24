
import sql from 'mssql';

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};

export async function getConnection() {
    try {
        const pool = await sql.connect(config);
        console.log("Connected to DB");
        return pool;
    } 
    catch (err) {
        console.error("DB ERROR:", err);
        throw err;
    }
}

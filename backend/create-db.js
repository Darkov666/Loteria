
const { Client } = require('pg');

const client = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: 'postgres',
    port: 5432,
});

async function createDb() {
    try {
        await client.connect();
        const res = await client.query("SELECT 1 FROM pg_database WHERE datname = 'loteria_db'");
        if (res.rowCount === 0) {
            console.log("Creating database 'loteria_db'...");
            await client.query('CREATE DATABASE loteria_db');
            console.log("Database created successfully.");
        } else {
            console.log("Database 'loteria_db' already exists.");
        }
    } catch (err) {
        console.error("Error creating database:", err.message);
    } finally {
        await client.end();
    }
}

createDb();

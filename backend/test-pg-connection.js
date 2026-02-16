
const { Client } = require('pg');

const passwords = ['postgres', '', 'root', 'admin', '1234', 'password'];
const user = 'postgres';
const host = 'localhost';
const port = 5432;
const db = 'postgres'; // Default DB to check auth

async function testConnection(password) {
    const client = new Client({
        user,
        host,
        database: db,
        password,
        port,
    });

    try {
        await client.connect();
        console.log(`[SUCCESS] Connected with password: "${password}"`);
        await client.end();
        return true;
    } catch (err) {
        console.log(`[FAILED] Password: "${password}" - Error: ${err.message}`);
        await client.end();
        return false;
    }
}

async function main() {
    console.log("Testing common passwords for user 'postgres'...");
    for (const pass of passwords) {
        const success = await testConnection(pass);
        if (success) {
            console.log("Found working password!");
            process.exit(0);
        }
    }
    console.log("All common passwords failed.");
    process.exit(1);
}

main();

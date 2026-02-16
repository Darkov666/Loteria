
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        console.log("Attempting to connect to database...");
        await prisma.$connect();
        console.log("Connection successful!");
    } catch (e) {
        console.error("Connection failed:", e.message);
        if (e.message.includes("P1001")) {
            console.log("Hint: Is the database server running at localhost:3306?");
        }
        if (e.message.includes("P1013")) {
            console.log("Hint: Invalid database string or insufficient permissions.");
        }
    } finally {
        await prisma.$disconnect();
    }
}

main();

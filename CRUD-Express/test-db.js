const db = require('./database/connection');

async function testConnection() {
    try {
        const [rows] = await db.query('SELECT * FROM book');

        console.log('Database connection successful!');
        console.log('Books in database:');
        console.table(rows);

    } catch (error) {
        console.error('Database connection failed:', error.message);
    } finally {
        await db.end();
    }
}

testConnection();

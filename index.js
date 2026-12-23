
const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = 3000;

// Підключення до PostgreSQL
const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'mydb'
});

// Перевірка підключення до БД
async function connectToDatabase() {
    try {
        await pool.query('SELECT NOW()');
        console.log('Successfully connected to PostgreSQL!');
    } catch (error) {
        console.error('Database connection error:', error.message);
        process.exit(1);
    }
}

// Головна сторінка
app.get('/', (req, res) => {
    res.send('Node.js application is running with PostgreSQL!');
});

// Перевірка з'єднання з БД
app.get('/db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW() AS current_time');
        res.json({
            message: 'Successfully connected to PostgreSQL!',
            time: result.rows[0].current_time
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

async function startServer() {
    await connectToDatabase();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

startServer();

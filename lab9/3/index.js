const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const db = new sqlite3.Database('./orders.db', (err) => {
    if (err) {
        console.error("DB Error:", err.message);
    } else {
        console.log("Connected to SQLite database!");
        db.run(`CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT,
            phone TEXT,
            product TEXT,
            address TEXT,
            status TEXT DEFAULT 'รอดำเนินการ'
        )`);
    }
});

app.get('/', (req, res) => {
    db.all("SELECT * FROM orders", [], (err, rows) => {
        if (err) return res.status(500).send("Database Error");
        res.render('index', { orders: rows });
    });
});

app.post('/add', (req, res) => {
    const { customer_name, phone, product, address } = req.body;
    const sql = "INSERT INTO orders (customer_name, phone, product, address, status) VALUES (?, ?, ?, ?, 'รอดำเนินการ')";
    db.run(sql, [customer_name, phone, product, address], (err) => {
        if (err) console.error(err.message);
        res.redirect('/');
    });
});

app.post('/update', (req, res) => {
    const { id, status } = req.body;
    const sql = "UPDATE orders SET status = ? WHERE id = ?";
    db.run(sql, [status, id], (err) => {
        if (err) console.error(err.message);
        res.redirect('/');
    });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
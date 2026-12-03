const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

const db = new sqlite3.Database('./questions.db', (err) => {
    if (err) console.error("Error opening database:", err.message);
    else console.log("Connected to the SQLite database.");
});

app.get('/', (req, res) => {
    const sql = "SELECT * FROM questions";
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).send("Database Error");
        res.render('index', { questions: rows, score: null, total: null });
    });
});

app.post('/', (req, res) => {
    const userAnswers = req.body;
    const sql = "SELECT * FROM questions";
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).send("Database Error");
        let score = 0;
        let total = rows.length;
        rows.forEach(q => {
            if (userAnswers['q' + q.QID] === q.Correct) {
                score++;
            }
        });
        res.render('index', { questions: rows, score: score, total: total });
    });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
// server.js
const express = require('express');
const app = express();
const PORT = 3000;

let quotes = [];

app.use(express.static('public'));
app.use(express.json());

app.post('/api/quotes', (req, res) => {
    const { quote } = req.body;
    if (quote) {
        quotes.push(quote);
        res.status(201).json({ message: 'Quote saved.' });
    } else {
        res.status(400).json({ message: 'Quote is required.' });
    }
});

app.get('/api/quotes', (req, res) => {
    res.json(quotes);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
    
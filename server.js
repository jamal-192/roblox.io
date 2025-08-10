const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/save', (req, res) => {
    console.log('Получены данные:', req.body);
    res.sendStatus(200);
});

app.listen(3000, () => {
    console.log('Сервер запущен на http://localhost:3000');
});


const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome!</h1>
        <p>Time ki tinadam, padukovadam health ki manchidhi.</p>
        <p>My first Node.js cloud web page.</p>
    `);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

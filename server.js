const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to My Website!</h1>
        <h2>Node.js Cloud Deployment</h2>
        <p>Successfully hosted using Render.</p>
        <p>Updated my first cloud application!</p>
    `);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

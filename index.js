const express  = require('express');

const app = express();

let port = 8000;



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// app.use((req, res) => {
//     res.status(404).send('404 Not Found');
// });

// app.use((req, res) => {
//     console.log(req);
//     res.send('Hello from Express!');
// });

app.get('/', (req, res) => {
    res.send('Hello from Express!');
});

app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

app.get('/contact', (req, res) => {
    res.send('This is the contact page.');
});

app.get('/temp', (req, res) => {
    res.send('This is the temp page.');
});

app.get('/help', (req, res) => {
    res.send('This is the help page.');
});





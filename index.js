const express  = require('express');

const app = express();

let port = 8000;



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

app.use((req, res) => {
    res.status(404).send('404 Not Found');
});

app.use((req, res) => {
    console.log(req);
    res.send('Hello from Express!');
    

});




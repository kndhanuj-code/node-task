const express = require('express');
const cors = require('cors');

const port =process.env.PORT || 5000;

require('./db');

const app = express();

app.use(cors());
app.use(express.json());



app.get('/api', (req, res) => {
    res.send("Welcome to server");
});


app.use('/', require('./app'));


app.listen(port,() => {
    console.log(`Server is running on port ${port}`);
});

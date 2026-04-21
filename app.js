const express = require('express');
const bakeryroute = require('./routes/cakeroutes');
const connectDB = require('./configs/dbconfig');
const PORT = process.env.PORT;
const app=express();
app.use(express.json());
connectDB();
app.use('/', bakeryroute);
app.listen(PORT,() =>
{
    console.log("Port 3500 runs perfectly");
});



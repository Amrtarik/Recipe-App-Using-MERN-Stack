const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const PORT = process.env.PORT || 3000;
const connectDB = require('./config/connectionsDB');


connectDB();
app.use(express.json());
app.use("/recipe", require("./routes/recipe"));
app.listen(PORT, (err) =>{
    console.log(`Server is running on port ${PORT}`);
})

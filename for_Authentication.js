
const express = require("express");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.send("Hello");
});

app.get("/register", (req, res) => {
    res.send("Welcome to Registration Page");
});

app.post("/register", async (req, res) => {
    const { username, password } = req.body;
    console.log("Successful", username, password);
    //res.send("Registration Successful");
    res.send({entered_username:username, enter_password:password});
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

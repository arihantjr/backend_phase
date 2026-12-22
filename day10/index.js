

const express = require("express");
const app = express();
const main = require("./database");
const User = require("./user");

app.use(express.json());

app.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).send(user);
    } catch (err) {
        res.status(400).send(err.message);
    }
});

app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).send(users);
        
    } catch (err) {
        res.status(500).send(err.message);
    }
});
main()
    .then(() => {
        console.log("Database connected successfully");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    })
    .catch((err) => {
        console.error("Error connecting to database:", err);
    });

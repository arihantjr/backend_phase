const express = require("express");
const main = require("./database");
const User = require("./user");
const validateUser = require("./validateuser");

const app = express();
app.use(express.json());

// Create user with pre-save validation
app.post("/users", async (req, res) => {
  try {
    const errors = validateUser(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const user = new User(req.body);
    await user.save();
    return res.status(201).send(user);
  } catch (err) {
    return res.status(400).send(err.message);
  }
});

// Get all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    return res.status(200).send(users);
  } catch (err) {
    return res.status(500).send(err.message);
  }
});

// Starter login route (replace with bcrypt + hashed password check once auth fields are added)
app.post("/login", async (req, res) => {
  try {
    const { _id, emailId, password } = req.body;

    if (!password || (!_id && !emailId)) {
      return res.status(400).json({ error: "Provide _id or emailId and password" });
    }

    const user = _id
      ? await User.findById(_id)
      : await User.findOne({ emailId });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (user.password && user.password !== password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    return res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    return res.status(400).send(err.message);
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
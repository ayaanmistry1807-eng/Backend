const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("TrackMyClass backend is running 🚀");
});

app.post("/login", (req, res) => {

    const { role, id, password } = req.body;

    const users = {
        Admin: { id: "admin", password: "admin123" },
        Teacher: { id: "teacher", password: "teach123" },
        Parent: { id: "parent", password: "parent123" },
        Student: { id: "student", password: "student123" }
    };

    if (users[role] && users[role].id === id && users[role].password === password) {
        res.json({ success: true, role });
    } else {
        res.json({ success: false, message: "Invalid ID or Password" });
    }
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});


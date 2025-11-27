const express = require("express");
const mysql = require("mysql2");
const path = require("path"); // Add this

const app = express();

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files (optional, but helpful)
// app.use(express.static(__dirname)); // Uncomment if you want to serve other static files
app.use(express.static('.')); // This serves files from the root directory
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "student_db"
});

db.connect((err) => {
    if (err) {
        console.error("MySQL connection error:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// Root route - serve the HTML form
app.get("/", (req, res) => {
    res.render("form");
    });


// Handle form submission
app.post("/submit", (req, res) => {
    const { name, email, password } = req.body;
    console.log("Received:", name, email, password);

    // Insert into database
    const sql = "INSERT INTO students (name, email, phone) VALUES (?, ?, ?)";
    db.query(sql, [name, email, password], (err, result) => {
        if (err) {
            console.error("Insert error:", err);
            return res.status(500).send("Error saving data");
        }
        console.log("Inserted:", result);
        // Optional: Run query but don't block response
    db.query("SELECT * FROM students", (err, result) => {
        if (err) {
            console.error("Query error:", err);
        } 
        else {
            //console.log("Students:", result);
            res.render("database", { students: result });
        }
    });
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
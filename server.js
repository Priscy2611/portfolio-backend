const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Priscila Mpembela - Portfolio API is running!" });
});

// Portfolio data route
app.get("/api/portfolio", (req, res) => {
  res.json({
    name: "Priscila Mpembela",
    title: "Data Science Student & Web Developer",
    skills: [
      "Data Analysis",
      "Machine Learning",
      "Web Development",
      "Python",
      "SQL",
      "Power BI",
      "Excel"
    ],
    projects: [
      {
        name: "Student Performance Analysis",
        description: "Used Python and Power BI to analyze student performance trends."
      },
      {
        name: "Random Forest Prediction",
        description: "Developed machine learning models for predictive analytics."
      },
      {
        name: "Supply Chain Banking Platform",
        description: "Connects suppliers, anchors, and distributors to help SMEs access bank loans."
      },
      {
        name: "Portfolio Website",
        description: "Designed and developed a responsive personal portfolio website."
      }
    ],
    contact: {
      email: "priscilampembela@gmail.com",
      linkedin: "Priscila Mpembela",
      github: "Priscy26"
    }
  });
});

// Contact form route
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please provide name, email, and message." });
  }

  console.log("New contact message from:", name, email);
  res.json({ success: true, message: "Message received! Thank you for reaching out." });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

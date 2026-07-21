import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";

import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";

import User from "./models/User.js";
import Job from "./models/Job.js";
import Blog from "./models/Blog.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/blogs", blogRoutes);

app.get("/", (req, res) => {
  res.send("Martex API is running...");
});

// Database and Server setup
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/martex";

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected Successfully.");
    
    // Seed initial data
    await seedAdmin();
    await seedInitialJobs();
    await seedInitialBlogs();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection error: ", err);
  });

// Seeding function for default admin
async function seedAdmin() {
  try {
    const adminEmail = "admin@martex.com";
    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists) {
      await User.create({
        name: "Admin User",
        email: adminEmail,
        password: "adminpassword",
        role: "admin",
      });
      console.log("Seeded default admin account: admin@martex.com / adminpassword");
    }
  } catch (error) {
    console.error("Error seeding admin: ", error);
  }
}

// Seeding function for initial job listings
async function seedInitialJobs() {
  try {
    const jobsCount = await Job.countDocuments();
    if (jobsCount === 0) {
      const initialJobs = [
        {
          title: "Senior Account Executive",
          category: "sales",
          location: "New York, NY / Full time",
          type: "Full time",
          description: "We are seeking a high-performing Senior Account Executive to join our Sales team and drive growth for Martex.",
          responsibilities: [
            "Manage the entire sales cycle from prospecting to closing",
            "Present product demos to high-level prospects",
            "Collaborate with marketing to optimize lead generation pipelines",
            "Maintain strong relations with existing clients to ensure retention"
          ],
          requirements: [
            "5+ years of software/SaaS sales experience",
            "Proven track record of exceeding sales quotas",
            "Strong communication and negotiation skills",
            "Experience with CRM tools like Salesforce"
          ]
        },
        {
          title: "Software Engineer, Security",
          category: "engineering",
          location: "Vancouver, BC / Remote",
          type: "Remote",
          description: "Join our Engineering team to implement, audit, and improve safety and security layers across all Martex web applications.",
          responsibilities: [
            "Perform security code audits and vulnerability assessments",
            "Implement threat modeling and OAuth secure flows",
            "Ensure adherence to data compliance regulations like GDPR/HIPAA",
            "Build robust security monitoring and alerting systems"
          ],
          requirements: [
            "3+ years of professional backend security engineering",
            "Strong understanding of cryptography, security protocols, and secure coding",
            "Experience with Node.js, Docker, and AWS security controls",
            "Excellent problem-solving and analytics capabilities"
          ]
        },
        {
          title: "Senior Backend Engineer",
          category: "engineering",
          location: "New York, NY / Full time",
          type: "Full time",
          description: "We are looking for a Senior Backend Engineer who loves building scalable, clean, and efficient APIs and backend services.",
          responsibilities: [
            "Design and build highly scalable backend REST APIs",
            "Optimize database structures, indexing, and query efficiencies",
            "Write robust unit and integration tests",
            "Mentor junior and mid-level developers on backend best practices"
          ],
          requirements: [
            "5+ years building backend systems using Node.js/Express, Python, or Go",
            "Strong command over SQL databases and NoSQL solutions like MongoDB",
            "Experience with Redis caching and message queues like RabbitMQ",
            "Knowledge of microservices architectures and containerization"
          ]
        }
      ];

      await Job.insertMany(initialJobs);
      console.log("Seeded initial job listings successfully.");
    }
  } catch (error) {
    console.error("Error seeding jobs: ", error);
  }
}

// Seeding function for initial blog posts
async function seedInitialBlogs() {
  try {
    const blogsCount = await Blog.countDocuments();
    if (blogsCount === 0) {
      const initialBlogs = [
        {
          title: "Congue magna tempor and ipsum Martex sapien turpis laoreet augue",
          category: "Social Media Marketing",
          summary: "Aliqum mullam blandit vitae and tempor sapien and donec lipsum gravida porta undo velna dolor libero a risus aliquet tempus posuere.",
          content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
          author: "Martex Team",
          imageUrl: "https://martex-tailwindcss.ibthemespro.com/images/blog/post-11-img.jpg",
          date: "Apr 28, 2026",
        },
        {
          title: "Aliqum mullam porta blandit: tempor sapien and gravida",
          category: "Product News",
          summary: "Egestas luctus vitae augue and ipsum ultrice quisque in cursus lacus feugiat congue diam ultrice laoreet sagittis.",
          content: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
          author: "Helen J.",
          imageUrl: "https://martex-tailwindcss.ibthemespro.com/images/blog/post-8-img.jpg",
          date: "Apr 28, 2026",
        },
        {
          title: "Porttitor cursus fusce egestas CEO cursus at magna sapien",
          category: "Community",
          summary: "Aliqum mullam ipsum vitae and blandit vitae tempor sapien and donec lipsum.",
          content: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.",
          author: "Martex Team",
          imageUrl: "https://martex-tailwindcss.ibthemespro.com/images/blog/post-2-img.jpg",
          date: "Apr 14, 2026",
        }
      ];

      await Blog.insertMany(initialBlogs);
      console.log("Seeded initial blog posts successfully.");
    }
  } catch (error) {
    console.error("Error seeding blogs: ", error);
  }
}

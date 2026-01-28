import express from "express"; // Import the function, not the Type
import multer from "multer";
import cors from "cors"; // Remove the curly braces
import session from "express-session";
import https from "https";
import fs from "fs";
import "dotenv/config";
import mongoose from "mongoose";

import test from "./routes/test.js";
import login from "./routes/login.js";
import signup from "./routes/signup.js";

const app = express();
const PORT = 4000;

const url = "mongodb://127.0.0.1:27017";
async function connectDB() {
  await mongoose.connect(url + "/experiment");
  console.log("connected");
}

connectDB().catch(console.error);

// Basic Middleware setup (usually needed if you're importing these)
app.use(
  session({
    name: "sid", // cookie name (optional)
    secret: process.env.SESSION_SECRET || "fallback-secret", // 🔐 must be hidden in env
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: true, // true ONLY in HTTPS
      sameSite: "none",
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

app.use(
  cors({
    origin: process.env.API,
    credentials: true,
  })
);
app.use(express.json());

const options = {
  key: fs.readFileSync(process.env.SSL_KEY),
  cert: fs.readFileSync(process.env.SSL_CERT),
};

//Routes
app.use("/api", test);
app.use("/api", signup);
app.use("/api", login);

https.createServer(options, app).listen(PORT, () => {
  console.log("Running in port " + PORT);
});

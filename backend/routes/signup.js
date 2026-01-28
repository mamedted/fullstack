import express from "express";
import User from "../models/user.js";

const routes = express.Router();

routes.post("/signup", async (req, res) => {
  try {
    let { firstname, lastname, email, password } = req.body;

    const newUser = new User(req.body);
    newUser.save();

    req.session.username = firstname;
    console.log(`Session saved: ${req.session.username}`);
    res.status(201).json({ status: "SUCCESS" });
  } catch (err) {
    console.error(err);
  }
});

export default routes; // Replaces module.exports

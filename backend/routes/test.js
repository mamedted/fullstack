import express from "express";
import User from "./../models/user.js";

const routes = express.Router();

routes.post("/test", async (req, res) => {
  try {
    let { name } = req.body;

    const newUser = new User({ firstname: name });
    newUser.save();

    req.session.username = name;
    console.log(`Session saved: ${req.session.username}`);
    res.json({ status: `Welcome ${name}` });
  } catch (err) {
    console.error(err);
  }
});

export default routes; // Replaces module.exports

import express from "express";
import User from "../models/user.js";
const routes = express.Router();

routes.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) {
      if (user.password === password) {
        res.json({ status: "SUCCESS", user });
      } else {
        res.json({ status: "INCORRECT" });
      }
    } else {
      console.log("note_exist");
      res.json({ status: "NOT_EXIST" });
    }
  } catch (err) {
    console.log(err);
  }

  //   console.log(`Current Session saved is: ${req.session.username}`);
  //   res.json({ status: `You are ${req.session.username}` });
});

export default routes; // Replaces module.exports

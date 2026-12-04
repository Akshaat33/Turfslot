import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/userModel.js";

function sendUser(res, user) {
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
  res.json({ token, role: user.role });
}

export async function signup(req, res) {
  const { email, password } = req.body;

  if (!email || !password || password.length < 6) {
    return res.status(400).json({ message: "Enter email and 6+ character password" });
  }

  const existing = await findUserByEmail(email.toLowerCase());
  if (existing) {
    return res.status(409).json({ message: "Account already exists" });
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await createUser(email.toLowerCase(), hash);
  sendUser(res, user);
}

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Enter email and password" });
  }

  const user = await findUserByEmail(email.toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(400).json({ message: "Wrong email or password" });
  }

  sendUser(res, user);
}

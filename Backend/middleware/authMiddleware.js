import jwt from "jsonwebtoken";

export function checkLogin(req, res, next) {
  try {
    const token = req.headers.authorization.split(" ")[1];
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: "Please sign in again" });
  }
}

export function checkOwner(req, res, next) {
  if (req.user.role !== "owner") {
    return res.status(403).json({ message: "Owner only" });
  }
  next();
}

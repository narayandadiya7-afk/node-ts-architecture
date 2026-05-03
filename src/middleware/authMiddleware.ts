const SECRET_KEY = "123456789";
const jwt = require("jsonwebtoken");
import { Request, Response, NextFunction } from "express";
import { TAuthorizationModel } from "../types/common";

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).send("Authorization header is missing");
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);

    const auth_token: TAuthorizationModel = {
      userId: decoded.id,
      orgId: decoded.org_id,
      isMaster: decoded.ismaster,
      userName: decoded.username,
    };

    req.body = { ...req.body, auth_token };
  } catch (err) {
    res.status(401).send("Invalid jwt Token");
    return;
  }

  next();
};

export default authMiddleware;

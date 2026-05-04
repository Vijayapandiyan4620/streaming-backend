import { Request, Response, NextFunction } from "express";
import { registerUser, loginUser } from "../services/auth.service";
import { logger } from "../middleware/logger";

export const registerController = async (req: Request, res: Response, next: NextFunction) => {
  try {
     logger.info("Upload API called");
    const user = await registerUser(req.body);
    res.status(201).json({ user });
  } catch (err) {
    logger.error("File not provided");
    next(err);
  }
};

export const loginController = async (req: Request, res: Response, next: NextFunction) => {
  try {
     logger.info("Upload API called");
    const result = await loginUser(req.body);
    res.status(200).json(result);
  } catch (err) {
    logger.error("Error occurred while logging in");
    next(err);
  }
};
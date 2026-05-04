import { Request, Response, NextFunction } from "express";
import { createMediaService, getAllMediaService } from "../services/media.service";
import { logger } from "../middleware/logger";

export const uploadMediaController = async (req: any, res: any, next: NextFunction) => {
  try {
    logger.info("Upload API called");
    const file = req.file;
    const media = await createMediaService(file, req.user);
    res.status(201).json(media);
  } catch (err) {
    logger.error("Error occurred while uploading media");
    next(err);
  }
};

export const getMediaController = async (req: Request, res: Response, next: NextFunction) => {
  try {
      logger.info("Get Media API called");
    const mediaList = await getAllMediaService();
    res.status(200).json(mediaList);
  } catch (err) {
    logger.error("Error occurred while fetching media");
    next(err);
  }
};
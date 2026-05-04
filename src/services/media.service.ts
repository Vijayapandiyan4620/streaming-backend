import { Media } from "../models/mediaModel";
import { User } from "../models/userModel";

export const createMediaService = async (file: Express.Multer.File, user: any) => {
  if (!file) throw new Error("File not provided");
  if (!user || !user.id) throw new Error("Invalid user");

  const media = await Media.create({
    filename: file.filename,
    path: file.path,
    type: file.mimetype,
    userId: user.id
  });

  return media;
};

export const getAllMediaService = async () => {
  const mediaList = await Media.findAll({
    include: [
      {
        model: User,
        as: "user", 
        attributes: ["id", "email"],
        required: true, 
      },
    ],
  });

  return mediaList;
};
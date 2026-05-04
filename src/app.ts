import express from "express";
import { sequelize } from "./config/db";
import authRoutes from "./routes/v1/auth.routes";
import mediaRoutes from "./routes/v1/media.routes";
import { errorHandler } from "./middleware/error.middleware";
import{rateLimiter} from "./middleware/rateLimiter"

import "./models/associations"; // load associations

const app = express();
app.use(express.json());
app.use(rateLimiter);


app.use("/v1/auth", authRoutes);
app.use("/v1/media", mediaRoutes);

app.use(errorHandler);

const start = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log("Database synced!");
    app.listen(3000, () => console.log("Server running on port 3000"));
  } catch (err) {
    console.error(err);
  }
};

start();





    
 


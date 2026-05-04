import { User } from "./userModel";
import { Media } from "./mediaModel";


User.hasMany(Media, { foreignKey: "userId", as: "media" });


Media.belongsTo(User, { foreignKey: "userId", as: "user" });

export { User, Media };
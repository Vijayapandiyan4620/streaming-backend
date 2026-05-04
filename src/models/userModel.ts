import {  DataTypes,Model,Optional } from "sequelize";
import {sequelize} from '../config/db';

interface UserAttributes{
    id:number;
    email:string,
    password:string,
    role:"admin"|"user"
}

interface UserCreationAttributes extends Optional<UserAttributes,"id">{}

export class User extends Model<UserAttributes,UserCreationAttributes> implements UserAttributes{
    declare id: number;
  declare email: string;
  declare password: string;
  declare role: "admin" | "user";
}
User.init({
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true},
        email:{
            type:DataTypes.STRING,
            allowNull:false
        },
        password:{
            type:DataTypes.STRING,
            allowNull:false
        },
        role:{
            type:DataTypes.ENUM("admin","user")
        }
    },{
        sequelize,
        modelName:"User",
        tableName:"users",
        timestamps:true
    }
)


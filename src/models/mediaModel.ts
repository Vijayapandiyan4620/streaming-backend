import { DataTypes, Model,Optional } from "sequelize";
import { sequelize } from "../config/db";

interface MediaAttributes{
    id:number;
    filename:string;
    path:string;
    type:string
    userId:number

}

interface MediaCreationAttributes extends Optional<MediaAttributes,"id">{}


export class Media extends Model<MediaAttributes, MediaCreationAttributes> implements MediaAttributes{
    declare id:number;
    declare filename:string;
    declare path:string;
    declare type:string
    declare userId:number
}

Media.init({
    id:{type:DataTypes.INTEGER,autoIncrement:true,primaryKey:true},
    filename:{type:DataTypes.STRING,allowNull:false},
    path:{type:DataTypes.STRING,allowNull:false},
    type:{type:DataTypes.STRING,allowNull:false},
      userId: {
  type: DataTypes.INTEGER,
  allowNull: false,
}

},{
    sequelize,
    modelName:"Media",
    tableName:"media",
    timestamps:true
})
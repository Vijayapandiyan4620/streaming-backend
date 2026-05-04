import {Sequelize} from 'sequelize'

 export const sequelize = new Sequelize("streaming_db","root","vijay",{
    host:"localhost",
    dialect:"mysql"
})
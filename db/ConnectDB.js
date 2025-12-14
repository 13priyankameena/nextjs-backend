import mongoose,{connect}from "mongoose";

const ConnectDB = async (DATABASE_URL) =>{
try
{
    const DB_OPTION = {
    dbName : "usersDB",
}
    await mongoose.connect(DATABASE_URL,DB_OPTION);
    console.log("DATABASE connected successfully");
}
catch(error){
    console.log("DATABASE connection failed",error);
}
}
export default ConnectDB;
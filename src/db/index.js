import mongoose from "mongoose";
const connect_DB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/dasratkumar`,
    );
  
    console.log(
      
      "MongoDB Has been connected Successfully. HOST: ",
      connectionInstance.connection.host,
    );
  } catch (error) {
    console.log("MongoDB Connection Failed");
    process.exit(1);
  }
};

export default connect_DB;

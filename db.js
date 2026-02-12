const mongoose = require('mongoose');
const dotenv = require('dotenv');   
dotenv.config();


console.log(process.env.MONGO_URL)
mongoose.connect(process.env.MONGO_URL).then(()=>{ 
console.log("Connected to MongoDB");
}).catch((err)=>{
 console.log("Connection failed");
    console.log("Error",err);
});
module.exports=mongoose;
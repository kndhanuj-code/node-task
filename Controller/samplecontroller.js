


const newmodel = require('../Model/samplemodel');
const createuser= async(req, res) => {
    try {
        const{name ,age ,city}=req.body;
        const user= new newmodel({
            "name": name,
            "age": age,
            "city": city        
        });
const result= await user.save();
            res.status(200).json({ message:"User created successfully",data: result });
} catch (error) {
    res.status(201).json({ message:"Error in creating user" });
}}



const getuser =async(req, res) => {
    try {
        const users = await newmodel.find();
        res.status(200).json({ message:"Users details get successfully", data: users });
    } catch (error) {
        res.status(201).json({message:"Error "});
    }       
}

const updateUser=async(req , res)=>{
    try{
        const{id}=req.params
        const userinput = req.body;
        const result=await newmodel.findByIdAndUpdate(id ,userinput ,{new:true});
        res.status(200).json({message:"User updated successfully" ,data:result});
    }catch(error){
        res.status(201).json({message:"Error in updating user"});
    }   
}




const deleteUser=async(req ,res)=>{
    try{
        const{id}=req.params
const result=await newmodel.findByIdAndDelete(id)
        res.status(200).json({message:"User deleted successfully" });
    }catch(error){
        res.status(201).json({message:"Error in deleting user"});   
}
}







module.exports = { createuser , getuser , updateUser , deleteUser }; 
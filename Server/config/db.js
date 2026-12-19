import mongoose from 'mongoose';


export const connectDB =async () =>{
    mongoose.connect("mongodb+srv://guptaishita195_db_user:zCHwwfnRdegRofrM@cluster0.ve7re85.mongodb.net/AI")
    .then(()=>{
        console.log("DB CONNECTED");
    })
}
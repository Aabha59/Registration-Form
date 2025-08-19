
const mongoose=require ('mongoose'); 

async function mongoConnect(){

    try {
  await newUser.save();
} catch (err) {
  console.error("Save error:", err);
}

    try{
        await mongoose.connect("mongodb+srv://abha:Nm9KkaAsNQlE2W8z@cluster0.0kupjpt.mongodb.net/Registration?retryWrites=true&w=majority&appName=Cluster0",{
            useNewUrlParser: true,
            useUnifiedTopology:true
        });
        console.log("Mongobd connected");

    }catch(error){
        console.log("Mongo error"+ error);
        process.exit(0);
    }
}

module.exports=mongoConnect;


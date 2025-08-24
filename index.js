const express = require("express")
const {graphqlHTTP}=require("express-graphql")
const app= express();
const schema= require("./schema/schema")
const dotenv= require("dotenv")
const mongoose = require("mongoose")
const user= require("./models/User")
dotenv.config()
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("mongo db connected")
)
.catch((err) =>{
    console.log(err);
    
})


app.use("/graphql",graphqlHTTP({
    schema,
    graphiql: true
 
}))
 
app.listen(8000,()=>{
    console.log("server started");
    
})
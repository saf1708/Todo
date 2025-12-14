const mongoose = require('mongoose')
require("dotenv").config;

const dbConnect = ()=>{
    mongoose.connect(process.env.DATABASE_URL, {
        
    })
    .then(()=>{console.log("DB is connected")})
    .catch((err)=>{console.log("DB is not connected");
        console.error(err);
        process.exit(1);
    })
}
module.exports = dbConnect;
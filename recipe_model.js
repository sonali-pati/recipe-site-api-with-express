    

//     // const express= require("express");
//     const mongoose = require("mongoose");


//     const recipeSchema = mongoose.Schema({
//         name:{
//             type:String,
//             require:[true,"Name is mandatory please fill it"]
//             // mhanaje jar name takale nahi tar name is mandatory ha message yeil,to mongoose kadun nasel,to aapan takala ahe
//         },
//         discription:{
//             type:String,
//             require:true
//             // 
//         },
//         auther:{
//             type:String,
//             require:true
//         },
//         url:{
//             type:String,
//             require:true
//         },
//         rating:{

//             type:Number,
//             require:true

//         }
//     },{timestamps:true})

//   const recipeModel = mongoose.model("dishes",recipeSchema) ;
  
//   module.exports = recipeModel;
    

// SAME CODE PARAT PRACTICE KARANE HERE
    
      const mongoose = require("mongoose");

      const recipeSchema = mongoose.Schema({
        name:{
            type:String,
            require:true
        },
        discription:{
            type:String,
            require:true
        },
        cook:{
            type:String,
            require:true
        },
        url:{
            type:String,
            require:true
        },
        rating:{
            type:Number
        }
      },{timestamps:true})

      const recipeModel =   mongoose.model("dishes",recipeSchema);

      module.exports = recipeModel;
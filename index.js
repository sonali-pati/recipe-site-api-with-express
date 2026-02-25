   

  //  console.log("thank u for new project")
  //  const express = require("express");
  //  const cors = require("cors");
  //  const mongoose = require("mongoose");
  //  const recipeRoute = require("./routes/recipe")



  //  const app = express()

  //  mongoose.connect("mongodb://127.0.0.1:27017/dilicious_recipe")
  //  .then(()=>{
  //    console.log("db connection successfull")
  //  })

  //  app.use(express())
  //  app.use(cors())
   
  //  app.use("/recipes",recipeRoute)

  //  app.listen(8000,()=>{
  //   console.log("server is up & running today")
  //  })


      //  SAME CODE PARAT PRACTICE KARANE ETHE

      const express = require("express");
      const mongoose = require("mongoose");
      const cors = require("cors");
      const recipeRoute = require("./routes/recipe.js")

      const app = express()

      mongoose.connect("mongodb://127.0.0.1:27017/dilicious_recipe")
      .then(()=>{
        console.log(" db connection success")
      })
       
      // mongoose.connect("mongodb://127.0.0.1:27017/dilicious_recipe")
      //  .then(()=>{
      //    console.log("db connection successfull")
      //  })
    


      app.use(express.json())
      app.use(cors())

      app.use("/recipes",recipeRoute)


      app.listen(8000,(req,res)=>{
        console.log("server is up and running ")
      })
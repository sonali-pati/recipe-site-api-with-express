  

    //  SAME CODE PARAT PRACTICE KARANE ITHUN
         console.log("thank you for execution")
       const express= require("express")
      const mongoose = require("mongoose");

      const recipeModel= require("../models/recipe_model.js")

      const router = express.Router();
    
      // END POINT TO GET ALL RECIPES OR TO FETCH ALL RECIPES
       router.get("/",(req,res)=>{
          recipeModel.find()
          .then((allData)=>{
            console.log(allData)
            res.send(allData)
          })
          .catch((err)=>{
            console.log(err)
          })
          
       })
// with all property data navin tayar houn yet aahe &parat get request keli tar navin data pan add zalela asto
// mhanje ha endpoint barobar aahe
        router.post("/",(req,res)=>{
            let data= req.body
            recipeModel.create(data)
            .then((createData)=>{
                res.send(createData)
                // res.send({message:"data created"})
            })
            .catch((err)=>{
                console/log(err)
                res.send({message:"some problem"})
            })
        })
    // END POINT TO GET A SINGLE RECIPE BASE ON ID
        // thank you this bellow endpoint is also working
        // thunder client madhe path madhe auto generated id takanei,.e http://localhost:8000/recipes/66fe79a1db1e72d62481e5f4
        router.get("/:id",(req,res)=>{
          let id= req.params.id
          recipeModel.findOne({_id:id})
          .then((oneRecipe)=>{
            res.send(oneRecipe)
            res.send({message:"get single recipe"})
          })
          .catch((err)=>{
            console.log(err)
            res.send({message:"some problem"})
          })
        })
       
        // END POINT TO DELETE A RECIPE
        //  this endpoint is also working ,thuder client madhe ase takane http://localhost:8000/recipes/66fe79a1db1e72d62481e5f4
        // recipe deleted ha msg yet aahe right side la
          router.delete("/:id",(req,res)=>{
            let id = req.query.id
            recipeModel.deleteOne({_id:id})
            .then((msg)=>{
              res.send({message:"recipe deleted"})
            })
            .catch((err)=>{
              console,log(err)
              res.send({message:"some problem"})
            })
          })

          // ENDPOINT TO UPDATE A RECIPE
            // this endpoint is also working  ,right side la recipe updated ha message yeto &parat get request ne all fetch kele tar data navin je update kele tasa yeto
          router.put("/:id",(req,res)=>{
            let id= req.params.id
            let data= req.body
            recipeModel.updateOne({_id:id},data)
            .then((updated)=>{
              console.log(updated)
              // res.send(updated)
              res.send({message:"recipe updated"})
            })
            .catch((err)=>{
              console.log(err)
              res.send({message:"some problem"})
            })
          })
              

      module.exports = router;
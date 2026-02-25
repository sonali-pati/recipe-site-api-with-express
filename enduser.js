       


    //      const express=require('express');
    //      const bcryptjs=require('bcryptjs');
    //      const jwt=require("jsonwebtoken");
 
    //      const verifyToken=require('./verify-token')
 
    //      const userModel=require("../models/user-model");
    //      const userMovieModel=require("../models/user-movie-model")
 
    //      const router =express.Router();
 
    //      // endpoints for user registration or user cration
 
    //       router.post("/",(req,res)=>{
    //          let user=req.body;
 
    //          bcryptjs.genSalt(10,(err,salt)=>{
 
    //              if(err===null || err===undefined)
    //              {
    //                  bcryptjs.hash(user.password,salt,(err,encpass)=>{
                       
    //                      if(err===null || err=== undefined)
    //                      {
    //                          user.password=encpass;
 
    //                            userModel.create(user)
    //                           .then((doc)=>{
    //                            res.send({message:"user register successfully"})
    //                         })
 
    //                           .catch((err)=>{
    //                            console.log(err);
    //                          res.send({message:"some problem while registering user"})
    //                       })
 
 
    //                      }
 
 
    //                  })
    //              }
    //          })
 
 
           
             
    //       })
 
    //      //  endpoint for login
            
    //      router.post("/login",(req,res)=>{
    //        let userCred=req.body
           
    //        userModel.findOne({email:userCred.email})
    //        .then((user)=>{
    //         if(user!==undefined)
    //         {
    //          bcryptjs.compare(userCred.password,user.password,(err,result)=>{
    //              if(err===null || err===undefined)
    //              {
    //                  if(result===true)
    //                  {
    //                    jwt.sign(userCred,"secretkey",(err,token)=>{
    //                      if(err===null || err===undefined)
    //                      {
    //                        res.send({success:true,token:token,email:user.email,user_id:user._id})
    //                      }
    //                    })
    //                  }
    //                  else
    //                  {
    //                   res.send({message:"incorrect password"})
    //                  }
    //              }
    //          })
    //         }
    //         else
    //         {
    //          res.send({message:"not a valid user"})
    //         }
 
 
    //        })
    //        .catch((err)=>{
    //          console.log(err)
    //          res.send({message:"some problem while login in user"})
    //        })
 
 
 
    //      })
    //          //  endpoint to get single user info
 
    //            router.get("/:id",verifyToken,(req,res)=>{
 
    //              userModel.findOne({_id:req.params.id})
    //              .then((user)=>{
    //                console.log(user);
    //                res.send({success:true,user:user})
    //              })
    //              .catch((err)=>{
    //                console.log(err)
    //                res.send({success:false,message:"some problem while getting user info"})
    //              })
    //            })
 
 
    //          // when user click on play button tevha ha bellow endpoint
 
    //           router.post("/play",verifyToken,(req,res)=>{
    //            const user_movie=req.body;
               
    //            userMovieModel.findOne({movie:user_movie.movie,user:user_movie.user})
    //            .then((data)=>{
                   
    //              console.log(data) ;
 
    //             if(data===undefined || data===null)
    //             {
    //              userMovieModel.create(user_movie)
    //              .then((user_movie)=>{
    //                 res.send({success:true,message:"user movie created",user_movie:user_movie}) 
    //              })
    //              .catch((err)=>{
    //                console.log(err);
    //                res.send({message:"some problem while playing movie"})
    //              })
 
    //             }
 
    //             else
    //             {
    //                res.send({success:true,message:"user movie created",user_movie:data}) 
    //             }
 
    //           })
 
    //            .catch((err)=>{
    //              console.log(err);
    //              res.send({message:"some problem while playing"})
    //            })
 
    //      })
        
          
    //  // how much time user watch movie tyacha ha bellow endpoint ie. watched:0 put here updated value
         
 
    //       router.put("/closeplayer/:user_movie_id",verifyToken,(req,res)=>{
    //            let data= req.body;
    //            let id=req.params.user_movie_id ;
 
    //            userMovieModel.updateOne({_id:id},data)
    //            .then((info)=>{
    //               res.send({success:true,message:"player closed"})
    //            })
    //            .catch((err)=>{
    //               console.log(err)
    //               res.send({message:"some problem while closing"})
    //            })
    //       })   
 
 
 
 
        
 
    //      //  router.get("/something",verifyToken,(req,res)=>{
    //      //   res.send({message:"i am highly secured endpoint"})
    //      //  })
        
          
          
 
    //      module.exports=router;

    // SAME ABOVE CODE PRACTICE HERE AGIN

      const express = require("express")
      const mongoose= require("mongoose")
      const jwt= require("jsonwebtoken")
      const bcryptjs=require("bcryptjs")

      const userModel = require("./models/user-model.js")



               //      // endpoints for user registration or user cration
 
    //       router.post("/",(req,res)=>{
    //          let user=req.body;
 
    //          bcryptjs.genSalt(10,(err,salt)=>{
 
    //              if(err===null || err===undefined)
    //              {
    //                  bcryptjs.hash(user.password,salt,(err,encpass)=>{
                       
    //                      if(err===null || err=== undefined)
    //                      {
    //                          user.password=encpass;
 
    //                            userModel.create(user)
    //                           .then((doc)=>{
    //                            res.send({message:"user register successfully"})
    //                         })
 
    //                           .catch((err)=>{
    //                            console.log(err);
    //                          res.send({message:"some problem while registering user"})
    //                       })
 
 
    //                      }
 
 
    //                  })
    //              }
    //          })
 
 
           
             
    //       })

      //  ENDPOINT FOR USER CREATION

     // END POINT FOR LOGIN
        

       
    //      //  endpoint for login
            
    //      router.post("/login",(req,res)=>{
    //        let userCred=req.body
           
    //        userModel.findOne({email:userCred.email})
    //        .then((user)=>{
    //         if(user!==undefined)
    //         {
    //          bcryptjs.compare(userCred.password,user.password,(err,result)=>{
    //              if(err===null || err===undefined)
    //              {
    //                  if(result===true)
    //                  {
    //                    jwt.sign(userCred,"secretkey",(err,token)=>{
    //                      if(err===null || err===undefined)
    //                      {
    //                        res.send({success:true,token:token,email:user.email,user_id:user._id})
    //                      }
    //                    })
    //                  }
    //                  else
    //                  {
    //                   res.send({message:"incorrect password"})
    //                  }
    //              }
    //          })
    //         }
    //         else
    //         {
    //          res.send({message:"not a valid user"})
    //         }
 
 
    //        })
    //        .catch((err)=>{
    //          console.log(err)
    //          res.send({message:"some problem while login in user"})
    //        })
 
 
 
    //      })

    // ENDPOINT FOR LOGIN
     
  // END POINT TO GET SINGLE USER INFO

     

       //  endpoint to get single user info
 
    //            router.get("/:id",verifyToken,(req,res)=>{
 
    //              userModel.findOne({_id:req.params.id})
    //              .then((user)=>{
    //                console.log(user);
    //                res.send({success:true,user:user})
    //              })
    //              .catch((err)=>{
    //                console.log(err)
    //                res.send({success:false,message:"some problem while getting user info"})
    //              })
    //            })
         
      
      //  ENDPOINT TO GET SINGLE USER INFO
           
      
      // when user click on play button tevha ha bellow endpoint
 
      //           router.post("/play",verifyToken,(req,res)=>{
      //            const user_movie=req.body;
                 
      //            userMovieModel.findOne({movie:user_movie.movie,user:user_movie.user})
      //            .then((data)=>{
                     
      //              console.log(data) ;
   
      //             if(data===undefined || data===null)
      //             {
      //              userMovieModel.create(user_movie)
      //              .then((user_movie)=>{
      //                 res.send({success:true,message:"user movie created",user_movie:user_movie}) 
      //              })
      //              .catch((err)=>{
      //                console.log(err);
      //                res.send({message:"some problem while playing movie"})
      //              })
   
      //             }
   
      //             else
      //             {
      //                res.send({success:true,message:"user movie created",user_movie:data}) 
      //             }
   
      //           })
   
      //            .catch((err)=>{
      //              console.log(err);
      //              res.send({message:"some problem while playing"})
      //            })
   
      //      })
                

      // WHEN USER CLICKS ON PLAY BUTTON TVHA HA CODE RUN HOTO VARCH

            // how much time user watch movie tyacha ha bellow endpoint ie. watched:0 put here updated value
         
 
    //       router.put("/closeplayer/:user_movie_id",verifyToken,(req,res)=>{
    //            let data= req.body;
    //            let id=req.params.user_movie_id ;
 
    //            userMovieModel.updateOne({_id:id},data)
    //            .then((info)=>{
    //               res.send({success:true,message:"player closed"})
    //            })
    //            .catch((err)=>{
    //               console.log(err)
    //               res.send({message:"some problem while closing"})
    //            })
    //       })   
    // how much time user watch movie tyacha ha bellow endpoint ie. watched:0 put here updated value
 
    // HOW MUCH TIME USER WATCH MOVIE TYACHA HA BELLOE ENDPOINT I.E WATCH:0
 
       router.put("/closePlayer/:user_movie_id",(req,res)=>{
           let data= req.body
           let id= req.prams.user_movie_id
           userMovieModel.updateOne(({_id:id},data))
           .then((info)=>{
             res.send({sucess:true,message:"player close"})
           })
           .catch((err)=>{
            res.send({message})
           })
       })
                

      module .exports= router
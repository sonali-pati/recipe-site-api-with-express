

// const jwt=require("jsonwebtoken");

      
// module.exports= function verifyToken(req,res,next)
//         {

//           if(req.headers.authorization!==undefined)
//         {
//              let token = req.headers.authorization.split(" ")[1]
      
//              jwt.verify(token,"secretkey",(err,data)=>{
//               if(err===null)
//                {
//                  next()
//                  }
//               else
//                 {
//                  res.send({message:"invalid token please login again"})
//                  }

//              })
//         }

//         else
//          {
//            res.send({message:"please provide token"})
//          }
       
//        }

       



        // same above code practice here again

        let jwt = require("jsonwebtoken");

                function verifyToken(req,res,next){


                    if(req.headers.authorization!==undefined)
                    {
                    let token= req.headers.authorisation.split("")[1]
                       jwt.hash(token,secreatekey,(err,data)=>{
                        if(err===null)
                        {
                           next()
                        }
                        else
                        {
                            res.send({message:"invalid token please logiin again"})
                        }
                       })
                    }
                    else
                    {
                        res.send({message:"please provide token"})
                    }
                }
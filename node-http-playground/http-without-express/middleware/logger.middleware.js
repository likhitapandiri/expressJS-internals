function logger(req,res,next){
   console.log(req.method);
   console.log(req.url);
   console.log("log logger");
   next();
}

module.exports=logger;
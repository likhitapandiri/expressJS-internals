function logger(req,res){
   console.log(req.method);
   console.log(req.url);
}

module.exports=logger;
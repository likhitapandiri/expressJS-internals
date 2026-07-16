function createResponse(res){
   res.status = function (statusCode){
    this.statusCode = statusCode;

    return this;
   }

   res.json= function(data){
    this.setHeader("Content-Type", "application/json");

    this.end(JSON.stringify(data));
   }

     res.send = function (data) {
       if (typeof data === "object") {
         return this.json(data);
       }

       this.end(data);
     };

     return res;
}

module.exports=createResponse;
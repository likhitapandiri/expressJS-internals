function auth(req, res,next) {
  if (false) {
     return next(
      new Error("unauthorized")
     )
  }
  console.log("auth logger");

  next();
}

module.exports=auth;

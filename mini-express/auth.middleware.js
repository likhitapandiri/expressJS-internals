function auth(req, res,next) {
  if (false) {
     return next(
      new Error("unauthorized")
     )
  }

  next();
}

module.exports=auth;

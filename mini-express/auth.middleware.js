function auth(req, res,next) {
  if (true) {
    res.status(401).send("Unauthorized");
  }

  next();
}

module.exports=auth;

function json(req, res, next) {
  
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      if (body.length == 0) {
        req.body = {};
        return next();
      }
      try {
        req.body = JSON.parse(body);
        console.log(req.body);
        next();
      } catch (err) {
        next(err);
      }
    });
  };


module.exports=json;

//Why wasn't this in request.js
// Because parsing the body is asynchronous.
// request.js currently does synchronous work:
// req.path ,req.query = ...
// Those values are immediately available from req.url.
// But the body arrives over time
const fs = require("fs");
const path = require("path");

function static(folder) {
  return function (req, res, next) {
    const filePath = path.join(folder, req.path);

    fs.stat(filePath, (err, stats) => {
      if (err || !stats.isFile()) {
        return next();
      }

      const stream = fs.createReadStream(filePath);

      stream.on("error", next);

      stream.pipe(res); //No need to load the entire file into memory.This is also how Express serves static files internally.
    });
  };
}

module.exports = static;

module.exports = static;
/*
captures the core idea behind express.static(): 
it's simply middleware that checks whether a requested file exists and, if it does, streams it to the client; 
otherwise, it passes control to the next middleware or route.
*/
//app object itself doesn't "know" where a request should go. It only stores information about the routes.

const http = require("http");
const router = require("./router");
const { create } = require("domain");
const createRequest = require("./request");
const createResponse = require("./response");
const middlewareCheck = require("./middleware");
const errorHandler = require("./error.middleware");

function createApp() {
  // Private route registry
  //routes are private ,nobody outside can modify it
  //only get,post,listen can access it becuase of closures

  const routes = [];

  const middlewares = [];

  const errorMiddlewares = [];

  return {
    get(path, handler) {
      routes.push({
        method: "GET",
        path,
        handler,
      });
    },

    post(path, handler) {
      routes.push({
        method: "POST",
        path,
        handler,
      });
    },

    use(fn){
      if(fn.length === 4){
        errorMiddlewares.push(fn);
      }else{
      middlewares.push(fn);
      }
    },

    listen(port) {
      const server = http.createServer((req, res) => {
        // Find matching route
        const request = createRequest(req);//now ur router never recieves nodes raw req , it recieves your frameworks req
        const response = createResponse(res);
        let index=0;
        function next(err){
          if(err){
            errorHandler(err,request,response,next);
            return;
          }
          if (index === middlewares.length) {
            const route = router.match(routes, request);
            if (route) {
              return route.handler(request, response);
            }

            // No route matched
            response.statusCode = 404;
            response.setHeader("Content-Type", "application/json");
            response.send(
              JSON.stringify({
                message: "Route Not Found",
              }),
            ); //instead of end we call send
          }
          const middleware = middlewares[index++];
          middleware(request,response,next);
        }
        next();
      });

      server.listen(port, () => {
        console.log(`Server running on port ${port}`);
      });
    },
  };
}

module.exports=createApp;
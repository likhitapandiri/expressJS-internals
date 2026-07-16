//app object itself doesn't "know" where a request should go. It only stores information about the routes.

const http = require("http");
const router = require("./router");
const { create } = require("domain");
const createRequest = require("./request");
const createResponse = require("./response");

function createApp() {
  // Private route registry
  //routes are private ,nobody outside can modify it
  //only get,post,listen can access it becuase of closures

  const routes = [];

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

    listen(port) {
      const server = http.createServer((req, res) => {
        // Find matching route
        const request = createRequest(req);//now ur router never recieves nodes raw req , it recieves your frameworks req
        const response = createResponse(res);
        const route = router.match(routes, request);
        if(route){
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
      });

      server.listen(port, () => {
        console.log(`Server running on port ${port}`);
      });
    },
  };
}

module.exports=createApp;
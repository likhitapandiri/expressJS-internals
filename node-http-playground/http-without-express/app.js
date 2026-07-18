//app object itself doesn't "know" where a request should go. It only stores information about the routes.

const http = require("http");
const match = require("./matchRoutes");
const { create } = require("domain");
const createRequest = require("./request");
const createResponse = require("./response");
const middlewareCheck = require("./middleware");
const errorHandler = require("./middleware/error.middleware");

function createApp() {
  // Private route registry
  //routes are private ,nobody outside can modify it
  //only get,post,listen can access it becuase of closures

  const routes = [];

  const middlewares = [];

  const errorMiddlewares = [];

  const mountedRouters = [];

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

    use(arg1, arg2) {
      // app.use(logger)

      if (typeof arg1 === "function") {
        if (arg1.length === 4) {
          errorMiddlewares.push(arg1);
        } else {
          middlewares.push(arg1);
        }

        return;
      }

      // app.use("/users", router)

      mountedRouters.push({
        basePath: arg1,
        router: arg2,
      });
    },

    listen(port) {
      const server = http.createServer((req, res) => {
        // Find matching route
        const request = createRequest(req); //now ur router never recieves nodes raw req , it recieves your frameworks req
        const response = createResponse(res);
        let index = 0;

        function runRoute() {
          // App routes
          let route = match(routes, request);

          if (route) {
            return route.handler(request, response);
          }
          // Mounted routers
          for (const mounted of mountedRouters) {
            if (!request.path.startsWith(mounted.basePath)) {
              continue;
            }

            const originalPath = request.path;

            request.path = request.path.slice(mounted.basePath.length) || "/";

            route = match(mounted.router.getRoutes(), request);

            request.path = originalPath;

            if (route) {
              return route.handler(request, response);
            }
          }

          response.statusCode = 404;
          response.setHeader("Content-Type", "application/json");
          response.send(
            JSON.stringify({
              message: "Route Not Found",
            }),
          ); 
        }

        function next(err) {
          if (err) {
            errorHandler(err, request, response, next);
            return;
          }
          if (index === middlewares.length) {
             return runRoute();
          }

          const middleware = middlewares[index++];
          middleware(request, response, next);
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
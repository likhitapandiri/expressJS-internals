//app object itself doesn't "know" where a request should go. It only stores information about the routes.

const http = require("http");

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
        for (const route of routes) {
          if (route.method === req.method && route.path === req.url) {
            // Execute the registered callback
            return route.handler(req, res);
          }
        }

        // No route matched
        res.statusCode = 404;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            message: "Route Not Found",
          }),
        );
      });

      server.listen(port, () => {
        console.log(`Server running on port ${port}`);
      });
    },
  };
}

// Application Code
const app = createApp();
function homeHandler(req, res) {
  res.end("Home");
}

function getUsersHandler(req, res) {
  res.end("Get Users");
}

function createUserHandler(req, res) {
  res.end("Create User");
}

app.get("/", homeHandler);
app.get("/users", getUsersHandler);
app.post("/users", createUserHandler);

app.listen(3000);
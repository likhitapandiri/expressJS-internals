function createApp() {
    //routes are private ,nobody outside can modify it 
    //only get,post,listen can access it becuase of closures 

    const routes=[];
    return {
      get(path, handler) {
        routes.push({
          method: "GET",
          path: path,
          handler: handler,
        });

        console.log(routes);
      },
      post(path, handler) {
        routes.push({
          method: "POST",
          path: path,
          handler: handler,
        });
        console.log(routes);

      },
      listen() {},
    };
}
const app = createApp();
function homeHandler(req, res) {
  res.end("Home");
}

function usersPostHandler(req, res) {
  res.end("usersPostHandler");
}

function usersGetHanlder(req, res) {
  res.end("usersGetHanlder");
}
app.get("/",homehandler);

app.get("/users", usersPostHandler);

app.post("/users", usersGetHanlder);

console.log(app.routes);

//app object itself doesn't "know" where a request should go. It only stores information about the routes.

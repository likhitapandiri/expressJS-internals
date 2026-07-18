//applican code
const logger = require("./middleware/logger.middleware")
const auth = require("./middleware/auth.middleware");
const createApp = require("./app");
const json = require("./middleware/jsonParse.middleware");;
const app = createApp();
const userRouter=require("./userRouter");
const static = require("./middleware/static.middleware");
function homeHandler(req, res) {
  res.json({
    path:req.path,
    query:req.query,
    params:req.params,
  })
}

function getUsersHandler(req, res) {
    res.json({
      path: req.path,
      query: req.query,
      params: req.params,
    });
}

function createUserHandler(req, res) {
    res.json({
      path: req.path,
      query: req.query,
      params: req.params,
    });
}

function getUsersByIdHandler(req, res) {
  res.json({
    path: req.path,
    query: req.query,
    params: req.params,
  });
}

app.use(static("public"));
app.use(logger);
app.use(auth);
app.use(json()); 
app.use("/users", userRouter);
app.get("/", homeHandler);


app.listen(3000);
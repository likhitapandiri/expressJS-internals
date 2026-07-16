//applican code
const logger = require("./logger.middleware")
const auth = require("./auth.middleware");
const createApp = require("./app");
const json = require("./jsonParse.middleware");;
const app = createApp();
const userRouter=require("./userRouter");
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

app.use(logger);
app.use(auth);
app.use(json()); 
app.use("/users", userRouter);
app.get("/", homeHandler);


app.listen(3000);
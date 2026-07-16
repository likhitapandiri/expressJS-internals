//applican code
const logger = require("./logger.middleware")
const auth = require("./auth.middleware");
const createApp = require("./app");
const json = require("./jsonParse.middleware");

const app = createApp();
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
app.get("/", homeHandler);
app.get("/users", getUsersHandler);
app.post("/users", createUserHandler);
app.get("/users/:id",getUsersByIdHandler);


app.listen(3000);
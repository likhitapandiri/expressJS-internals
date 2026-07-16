//applican code
const createApp = require("./app");

const app = createApp();
function homeHandler(req, res) {
  res.json({
    path:req.path,
    query:req.query,
  })
}

function getUsersHandler(req, res) {
    res.json({
      path: req.path,
      query: req.query,
    });
}

function createUserHandler(req, res) {
    res.json({
      path: req.path,
      query: req.query,
    });
}

app.get("/", homeHandler);
app.get("/users", getUsersHandler);
app.post("/users", createUserHandler);


app.listen(3000);
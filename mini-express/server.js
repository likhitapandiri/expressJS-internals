//applican code
const createApp = require("./app");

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
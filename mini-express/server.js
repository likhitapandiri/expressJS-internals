//applican code
const createApp = require("./app");

const app = createApp();
function homeHandler(req, res) {
  res.send("Home");
}

function getUsersHandler(req, res) {
  res.send("Get Users");
}

function createUserHandler(req, res) {
  res.send("Create User");
}

app.get("/", homeHandler);
app.get("/users", getUsersHandler);
app.post("/users", createUserHandler);

app.listen(3000);
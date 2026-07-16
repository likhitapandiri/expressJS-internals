const createRouter = require("./router");

const userRouter = createRouter();

userRouter.get("/", (req, res) => {
  res.json({
    message: "All Users",
  });
});

userRouter.get("/:id", (req, res) => {
  res.json({
    id: req.params.id,
  });
});

userRouter.post("/", (req, res) => {
  res.status(201).json(req.body);
});

module.exports = userRouter;

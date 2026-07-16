function auth(req, res) {
  if (!loggedIn) {
    res.status(401).send("Unauthorized");
  }
}

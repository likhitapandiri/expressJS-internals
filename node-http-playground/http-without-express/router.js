function createRouter() {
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

    getRoutes() {
      return routes;
    },
  };
}

module.exports = createRouter;

// its same as app obj but there is no listen()
//because a router never starts an HTTP server.

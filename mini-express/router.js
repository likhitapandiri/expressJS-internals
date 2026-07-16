function match(routes,req){
            for (const route of routes) {
              if (route.method === req.method && route.path === req.path) {
                return route;
              }
            }

            return null;
}

module.exports={
    match,
}
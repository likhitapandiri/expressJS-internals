function match(routes,req){
            for (const route of routes) {
              if(route.method !== req.method){
                continue;
              }

              const result =matchPath(route.path,req.path);
                              req.params = result.params;

              if(result.matched){
                return route;
              }
            }

            return null;
}

function matchPath(routePath,requestPath){
    const routeParts = routePath.split("/").filter(Boolean);
    const requestParts = requestPath.split("/").filter(Boolean);

    if(routeParts.length != requestParts.length){
        return {
            matched:false,
            params:{}
        }
    }

    const params={};
    for(let i=0;i<routeParts.length;i++){
       const routePart = routeParts[i];
       const requestPart = requestParts[i];

       if(routePart.startsWith(":")){
        const key = routePart.slice(1);
        params[key]=requestPart;
       }else if(routePart !== requestPart){
        return {
            matched:false,
            params:{},
        }
       }
    }
    return {
        matched:true,
        params:params,
    }

}

module.exports={
    match,
}
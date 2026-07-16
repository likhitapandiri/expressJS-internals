

/*
 without middleware:

app.get("/users", (req, res) => {

    console.log(req.method);

    authenticate(req);

    validate(req);

    res.send("Users");
});

app.post("/users", (req, res) => {

    console.log(req.method);

    authenticate(req);

    validate(req);

    res.send("Created");
});
*/


/*
app.use(logger);app.use(auth);app.use(validate);

Nothing executes.Exactly like app.get().
It only stores them(registers them).

every use simply does middlewares.push(fn);
*/

function middlewareCheck(middlewares,req,res){
    for(const middleware of middlewares){
        middleware(req,res);
    }
}

module.exports=middlewareCheck;
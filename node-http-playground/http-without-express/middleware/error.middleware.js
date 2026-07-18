function errorHandler(err,req,res,next){
    console.log(err.message);

    res.status(500).json({
        message:err.message,
    })
}

module.exports=errorHandler;

//if a middleware or route throws an err -your server crashes,express prevents that 

/*
Instead of:

Middleware
↓
next()
↓
Middleware

It also supports:

Middleware
↓
next(err)
↓
Error Middleware
↓
Response
*/
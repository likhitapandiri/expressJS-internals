//responsibility

const { create } = require("node:domain");

// Node Request
// ↓
// Extend it
// ↓
// req.query
// req.params
// req.body

// req is instance of http.IncomingMessage,already has properties like 
// req.method;
// req.url;
// req.headers;
// req.socket;

//express doesnt replace this object ,it adds new properties and methods like
// req.query;
// req.params;
// req.body;
// req.get();
// req.ip;
// req.hostname;


function createRequest(req) {
    const url = new URL(req.url,"http://localhost");
    req.path = url.pathname;
    req.query = Object.fromEntries(
        url.searchParams.entries()
    );
    req.params = {}
    return req;
    //we didnt created a new obj,we enhanced the existing INcomingMessage Object,thats what express does 
}

module.exports=createRequest;
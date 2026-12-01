const http = require("http");

const myServer = http.createServer((req, res) => {
    console.log(req.headers);
    res.end("Hello from server Again");
});
myServer.listen(8000, () => console.log("server standard"));
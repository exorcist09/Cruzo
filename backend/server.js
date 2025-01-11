// main file of the app(entry point of the app)


const http = require("http");
const app = require("./app");
 const port = process.env.PORT || 3000;

const server = http.createServer(app);

server.listen(port,()=>{
    console.log(`Server started on port ${port}`);
});



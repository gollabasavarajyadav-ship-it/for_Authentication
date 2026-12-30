console.log("Hello Node.Js!")

const name = "Basavaraj";
console.log(`hello ${name}`)

//Synchronous
console.log("First");
console.log("Second");
console.log("Third");

/*Asynchronous
console.log("First");
setTimeout(() => {
    console.log("Second");
}, 2000);
console.log("Third");
*/

//Create and write a file
const fs = require("fs");
fs.writeFileSync("data.txt", "Welcome to Node.js");

//Read a file
const fs_1 = require("fs");
const data = fs_1.readFileSync("data.txt", "utf8");
console.log(data);


//HTTP module used to create a sever.
const http = require("http");
const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });
    res.end("Welcome to Node.js Server");
});
server.listen(3000, () => {
    console.log("Server running on port 3000");
});


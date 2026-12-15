console.log("Hello, JS!");
const fs = require("fs");
fs.writeFileSync("sample.txt", "Hello, JS!");
console.log("File written successfully!");
const data = fs.readFileSync("sample.txt", "utf8");
console.log("File content:", data);
fs.appendFileSync("sample.txt", "\nAppended text.");
console.log("File appended successfully!");
const deletedData = fs.readFileSync("sample.txt", "utf8");
console.log(" deletedData", deletedData);
const os = require("os");
console.log(os.hostname());
console.log(os.platform());
console.log(os.freemem());
console.log(os.version());
console.log(os.userInfo());


const http = require("http");
const server = http.createServer((req, res) => {
   
    if(req.url === "/about") {
        res.write("<h1 style ='color: blue;background-color: pink'>About Page</h1>");
        res.end();
    }else if(req.url === "/contact") {
        res.write("<h1 style ='color: blue;background-color: green'>Contact Page</h1>");
        res.end();
    }else {
        res.write("<h1 style ='color: blue;background-color: yellow'>Page not found</h1>");
        res.end();
    }
});
server.listen(4000, () => {
    console.log("http://localhost:4000");
});

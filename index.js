const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    res.writeHead(200, { "content-type": "text/html" });

    if (req.url === "/") {
      fs.readFile(
        path.join(__dirname, "templetes", "index.html"),
        "utf-8",
        (err, content) => {
          if (err) throw err;
          res.end(content);
        }
      );
    } else if (req.url === "/about") {
      fs.readFile(
        path.join(__dirname, "templetes", "about.html"),
        "utf-8",
        (err, content) => {
          if (err) throw err;
          res.end(content);
        }
      );
    } else if (req.url === "/api/admin") {
      // res.writeHead(200, { "content-type": "text/json" });

      const admin = { name: "Og'abek", surname: "Hotamov", age: "25" };

      res.end(JSON.stringify(admin));
    }
  } else if (req.method === "POST") {
    const email = [];

    req.on("data", (data) => {
      email.push(Buffer.from(data));
    });

    req.on("end", () => {
      const message = email.toString().split("=")[1];

      res.end(`vash email: ${message}`);
    });
  }
});

server.listen(3000, () => {
  console.log("Server has been started at port 3000");
});

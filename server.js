const http = require("node:http");
const products = require("./datas.json");

const server = http.createServer((req, res) => {
  console.log("Request Receive");
  console.log(req);
  console.log(res);

  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/") {
    res.statusCode = 200;

    return res.end(
      JSON.stringify({
        message: "Welcome to Product ",
      }),
    );
  }

  if (req.method === "GET" && req.url === "/products") {
    res.statusCode = 200;

    return res.end(JSON.stringify(products));
  }

  res.statusCode = 404;

  res.end(
    JSON.stringify({
      message: "Route not Found",
    }),
  );
});

server.listen(3000, "127.0.0.1", () => {
  console.log("server running on port 3000");
});

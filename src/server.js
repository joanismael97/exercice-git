const http = require("http");
const port = process.env.PORT || 3001;
const version = process.env.APP_VERSION || "dev";

http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200);
    return res.end("OK");
  }
  res.writeHead(200);
  res.end(`Version: ${version}`);
}).listen(port, () => console.log(`Server running on ${port}`));

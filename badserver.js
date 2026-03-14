const http = require("http");
const { characters } = require("./character");

const server = http.createServer((req, res) => {
  // Routing

  if (req.url === "/getCharacters") {
    const characterJSON = JSON.stringify(characters);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(characterJSON);
    return;
  }

  console.log(req);

  console.log(`Response Here ${res}`);

  res.writeHead(200, { "Content-Type": "text/plain" });

  res.end("This is my First Node JS Practice");
});

const PORT = 4000;

server.listen(PORT, () => {
  console.log(`Server Listening on Port ${PORT}`);
});

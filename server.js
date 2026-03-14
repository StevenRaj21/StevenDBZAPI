const http = require("http");
const { characters } = require("./character");
const { planets } = require("./planets");

const server = http.createServer((req, res) => {
// Characters Route

  if (req.url === "/getCharacters") {
    const characterJSON = JSON.stringify(characters);
    // console.log(characterJSON);
    
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(characterJSON);
    return;
  }

  // Planets Route
  if(req.url === "/getPlanets"){
    const planetJson = JSON.stringify(planets);
    // console.log(planetJson);
    
    res.writeHead(200, {"Content-Type": "application/json"});
    res.end(planetJson);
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

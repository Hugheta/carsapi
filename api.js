const http = require("http");

const carros = [
  { id: 1, marca: "Toyota", modelo: "Corolla", ano: 2022 },
  { id: 2, marca: "Honda",  modelo: "Civic",   ano: 2021 },
  { id: 3, marca: "Ford",   modelo: "Mustang", ano: 2023 },
];

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(carros));
});

server.listen(3000, () => {
  console.log("API ta rodando http://localhost:3000");
});
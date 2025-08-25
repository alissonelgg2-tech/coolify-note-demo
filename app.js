const http = require('http');
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
 res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
 res.end('Olá do servidor NodeJS via Coolify!');
}).listen(PORT, () => {
console.log(`Servidor a correr na porta ${PORT}`);
});
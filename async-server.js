const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    fs.readFile('archivo.txt', 'utf8', (err, data) => {

        if (err) {
            res.writeHead(500);
            res.end('Error al leer archivo');
            return;
        }

        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end(data);
    });
});

server.listen(3002, () => {
    console.log('Servidor asíncrono en puerto 3002');
});
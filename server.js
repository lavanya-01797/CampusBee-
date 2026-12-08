const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT ||3000;

const server = http.createServer((req, res) => {

    if (req.url === '/') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error loading website');
            }

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });

    } else if (req.url === '/api/college-data') {
        fs.readFile(path.join(__dirname, 'college-data.txt'), 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error reading college data');
            }

            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(data);
        });

    } else if (req.url === '/campusbee.png') {
        fs.readFile(path.join(__dirname, 'campusbee.png'), (err, data) => {
            if (err) {
                res.writeHead(404);
                return res.end('Bee image not found');
            }

            res.writeHead(200, { 'Content-Type': 'image/png' });
            res.end(data);
        });

    } else {
        res.writeHead(404); 
        res.end('Not found');
    }
});

server.listen(PORT,'0.0.0.0',() => {
    console.log('CampusBee server running at http://localhost:3000');
});

const net = require('net');

const client = new net.Socket();
const port = 5432;
const host = 'localhost';

console.log(`Checking connection to ${host}:${port}...`);

client.connect(port, host, () => {
    console.log(`Connected successfully to ${host}:${port}`);
    client.destroy();
});

client.on('error', (err) => {
    console.error(`Connection failed: ${err.message}`);
    client.destroy();
});

client.on('close', () => {
    console.log('Connection closed');
});

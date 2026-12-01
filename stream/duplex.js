import net from "node:net";

const server = net.createConnection((socket) => {
    socket.write("Welcome to server");

    socket.on("data", (data) => {
        console.log("client", data.toString());
    });
});
server.listenerCount(4000);
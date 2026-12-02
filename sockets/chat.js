module.exports = (io) => {

    io.on("connection", (socket) => {
        console.log("User Connected:", socket.id);

        // Join chat
        socket.on("join", (username) => {
            socket.username = username;
            console.log(username + " joined the chat");
        });

        // Send and receive messages
        socket.on("chatMessage", (message) => {
            io.emit("receiveMessage", {
                username: socket.username || "Anonymous",
                message: message,
                time: new Date()
            });
        });

        // Disconnect
        socket.on("disconnect", () => {
            console.log("User Disconnected:", socket.id);
        });
    });

};
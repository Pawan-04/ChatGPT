const {Server} = require("socket.io");


function initializeSocket(httpserver){
    const io = new Server(httpserver,{})
    io.on("connection",(socket)=>{
        console.log("a user connected",socket.id)   ;
    })
}   

module.exports = initializeSocket;
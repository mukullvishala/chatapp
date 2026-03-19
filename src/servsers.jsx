io.on("connection", (socket) => {
    if (socket.recovered) {
      // recovery was successful: socket.id, socket.rooms and socket.data were restored
    } else {
      // new or unrecoverable session
    }
  });
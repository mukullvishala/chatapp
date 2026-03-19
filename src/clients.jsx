socket.on("connect", () => {
    if (socket.recovered) {
      // any event missed during the disconnection period will be received now
    } else {
      // new or unrecoverable session
    }
  });
let onlineExperts = {};
let queues = {};
let chatHistory = {};

function sockets(io, socket, data, staticData) {
  
  socket.on('getUILabels', function(lang) {
    socket.emit('uiLabels', staticData.getUILabels(lang));
  });

  socket.on('createPoll', function(d) {
    data.createPoll(d.pollId, d.lang);
    socket.emit('pollData', data.getPoll(d.pollId));
    onlineExperts[d.pollId] = socket.id;
    if (!queues[d.pollId]) {
      queues[d.pollId] = [];
    }
    io.emit('onlineExpertsUpdate', onlineExperts);
    updateQueue(io, d.pollId);
  });


  socket.on('requestChat', function(d) {
    const roomId = d.expertID + "_" + socket.id;
    socket.join(roomId);

    if (!queues[d.expertID]) queues[d.expertID] = [];
    queues[d.expertID].push({
      roomId: roomId,
      visitorName: d.visitorName,
      visitorSocketId: socket.id
    });
    updateQueue(io, d.expertID);
  });

  socket.on('joinPrivateRoom', function(roomId) {
    socket.join(roomId);
    if (chatHistory[roomId]) {
      socket.emit('chatHistory', chatHistory[roomId]);
    }
  });


  socket.on('sendChatMessage', function(d) {
    if (!chatHistory[d.roomId]) chatHistory[d.roomId] = [];
    chatHistory[d.roomId].push(d);
    io.to(d.roomId).emit('chatMessage', d);
  });


  socket.on('closeChat', function(d) {
    if (!queues[d.expertID]) return;
    queues[d.expertID] = queues[d.expertID].filter(v => v.roomId !== d.roomId);
    io.to(d.roomId).emit('chatEnded');
    updateQueue(io, d.expertID);
    delete chatHistory[d.roomId];
  });

  socket.on('getExpertStatus', function() {
  socket.emit('onlineExpertsUpdate', onlineExperts);
  });

  socket.on('expertOffline', function() {
    for (let id in onlineExperts) {
      if (onlineExperts[id] === socket.id) {
        if (queues[id]) {
          queues[id].forEach(visitor => {
            io.to(visitor.visitorSocketId).emit('chatEnded');
          });
        }
        delete onlineExperts[id];
        delete queues[id];
        io.emit('onlineExpertsUpdate', onlineExperts);
      }
    }
  });

  socket.on('disconnect', function() {
    for (let id in onlineExperts) {
      if (onlineExperts[id] === socket.id) {
        if (queues[id]) {
          queues[id].forEach(visitor => {
            io.to(visitor.visitorSocketId).emit('chatEnded');
          });
        }
        delete onlineExperts[id];
        delete queues[id];
        io.emit('onlineExpertsUpdate', onlineExperts);
        return;
      }
    }
    for (let expertID in queues) {
      const beforeLength = queues[expertID].length;
      queues[expertID] = queues[expertID].filter(visitor => visitor.visitorSocketId !== socket.id);
      if (queues[expertID].length !== beforeLength) {
        updateQueue(io, expertID);
      }
    }
  });
}

function updateQueue(io, expertID) {
  const list = queues[expertID] || [];
  list.forEach((visitor, index) => {
    io.to(visitor.visitorSocketId).emit('chatStatus', {
      status: index < 2 ? 'active' : 'queued',
      roomId: visitor.roomId,
      position: index - 1
    });
  });
  if (onlineExperts[expertID]) {
    io.to(onlineExperts[expertID]).emit('expertRoomsUpdate', list);
  }
}

export { sockets };
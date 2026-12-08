let onlineExperts = {};

function sockets(io, socket, data, staticData) {
  
  socket.on('getUILabels', function(lang) {
    socket.emit('uiLabels', staticData.getUILabels(lang));
  });

  socket.on('createPoll', function(d) {
    data.createPoll(d.pollId, d.lang)
    socket.emit('pollData', data.getPoll(d.pollId));
    onlineExperts[d.pollId] = socket.id;
    io.emit('onlineExpertsUpdate', onlineExperts);
  });

  socket.on('joinPoll', function(pollId) {
    socket.join(pollId);
    socket.emit('questionUpdate', data.activateQuestion(pollId))
    socket.emit('submittedAnswersUpdate', data.getSubmittedAnswers(pollId));
  });

  socket.on('participateInPoll', function(d) {
    data.participateInPoll(d.pollId, d.name);
    io.to(d.pollId).emit('participantsUpdate', data.getParticipants(d.pollId));
  });

  socket.on('sendChatMessage', function(d) {
    io.to(d.roomId).emit('chatMessage', {
      sender: d.sender,
      message: d.message
    });
  });

  socket.on('getExpertStatus', function() {
    socket.emit('onlineExpertsUpdate', onlineExperts);
  });

  socket.on('expertOffline', function() {
    for (let expertID in onlineExperts) {
      if (onlineExperts[expertID] === socket.id) {
        delete onlineExperts[expertID];
        io.emit('onlineExpertsUpdate', onlineExperts);
      }
    }
  });
}

export { sockets };
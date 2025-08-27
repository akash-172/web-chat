const messageDTO = (message) => ({
  id: message._id,
  sender: message.sender,
  receiver: message.receiver,
  content: message.content,
  createdAt: message.createdAt,
});

module.exports = { messageDTO };

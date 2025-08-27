const userDTO = (user) => ({
  email: user.email,
  name: user.name,
  friends: user.friends,
});

module.exports = { userDTO };

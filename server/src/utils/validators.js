const validateEmailAndPassword = (email, password) => {
  if (!email || !password) {
    const err = new Error("Please provide email and password");
    err.statusCode = 400;
    throw err;
  }
};

const normalizeEmail = (email) => email?.toLowerCase().trim();

module.exports = { validateEmailAndPassword, normalizeEmail };

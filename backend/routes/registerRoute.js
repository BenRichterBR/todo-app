//import required modules
const { registerUser } = require('../controllers/registerUser');

//route to register
const registerRoute = (server) => {
    server.post('/register', registerUser);
};

//export route
module.exports = registerRoute;
//import required module
const { userController } = require('../controllers/userController');

//route to log in securely
const loginRoute = (server) => {
    server.get('/login', userController);
};

//export route
module.exports = loginRoute;
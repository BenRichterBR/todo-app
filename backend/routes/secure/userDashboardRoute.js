//import dependencies
const { jwtExtractor } = require('../../middleware/jwtExtractor');
const { usernameMiddleware } = require('../../middleware/usernameMiddleware');
const { longTaskMiddleware } = require('../../middleware/longTaskMiddleware');
const { contentTypeMiddleware } = require('../../middleware/contentTypeMiddleware');
const { createToDo, findAllToDos, updateToDo, deleteToDo } = require('../../controllers/todoController');

/**
 * declare routes
 * usernameMiddleware only needs to be called once during login, as without logging in no request can be made, and one can only login with a
 * valid email address.
 * longTaskMiddleware is only called for the routes where one alters the ToDo's description
 **/
const userDashboardRoute = (server) => {
    server.get('/login/dashboard', jwtExtractor, usernameMiddleware, findAllToDos);

    server.post('/login/dashboard/create', jwtExtractor, contentTypeMiddleware, longTaskMiddleware, createToDo);

    server.put('/login/dashboard/update', jwtExtractor, contentTypeMiddleware, longTaskMiddleware, updateToDo);

    server.delete('/login/dashboard/delete', jwtExtractor, deleteToDo);
};

//export routes
module.exports = userDashboardRoute;
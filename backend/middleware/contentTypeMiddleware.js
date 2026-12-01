//check whether a JSON content type is allowed
exports.contentTypeMiddleware = (req, res, next) => {
    
    try {
        if (req.is('json')) {
            next();
        }
    } catch (error) {
        console.log(error);
        res.status(415).json({ message: 'Unsupported content type. Must be JSON.' });
    }
};
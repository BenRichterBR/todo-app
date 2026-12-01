//import dependencies
const jwt = require('jsonwebtoken');

//extract given token and verify it
exports.jwtExtractor = (req, res, next) => {
    const jwtToken = req.headers['authorization'];

    //console.log('token is ', jwtToken);

    const tokenExtract = jwtToken.split(' ')[1];

    //console.log('tokenExtract is ', tokenExtract);

    try {
        const payload = jwt.verify(tokenExtract, 'to-do-list');

        req.payload = payload;

        //console.log('payload is ',payload);

        next();
    } catch (error) {
        console.log(error);
        res.status(403).json({ message: 'Invalid token.' });
    }
};

//for security purposes the secret key should be kept in a .env file
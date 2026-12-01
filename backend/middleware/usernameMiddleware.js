//check the username meets the requirements of being a Gmail account
exports.usernameMiddleware = (req, res, next) => {
    const username = req.payload.email;

    //console.log('username is ', username);

    const emailProvider = username.slice(-10);

    //console.log('sliced is ', emailProvider);

    if (emailProvider != '@gmail.com') {
        res.status(403).json({ message: 'Unfortunately, you need a Gmail account to use this application.' })
    } else {
        next();
    }
};
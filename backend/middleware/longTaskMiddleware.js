//reject tasks over 140 characters
exports.longTaskMiddleware = (req, res, next) => {
    const contentLength = req.headers['content-length'];

    //console.log('content length is ', contentLength);

    try {
        if (contentLength <= 154) {
            next();
        } else if (contentLength > 154) {
            res.status(413).json({ message: 'Content too long!' })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'An error occurred.' });
    }
};
 
//this-task-is-way-too-long-to-be-accepted-because-the-character-count-is-insanely-long-so-it-should-throw-a-server-error-because-who-on-earth-would-have-a-to-do-this-long
//this is a test string which is 169 characters long

/**
 * I chose 413 as the HTTP status code because according to MDN "the request body is larger than limits defined by the server", which I think
 * is what the task means. The only alternative I would find appropriate would be 400, as the task being too long can be interpreted as a "client error",
 * but that is a rather generalised description in this case. 
 * [Even though I suppose input length should be sorted in the frontend with the form / the form's JavaScript.]
 * 
 * The maximum content length allowed is 154 characters, because it includes 14 characters for 'content-length' (12) and 2 for the '' surrounding the length integer.
**/
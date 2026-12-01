//import dependencies
const jwt = require('jsonwebtoken');
const User = require('../models/userSchema');

//check username and password are given and match an entry in the DB. If true, generate token as response
exports.userController = async (req, res) => {

    try {
        const { email, password } = req.query;

        if (!email || !password) {
            return res.status(400).json({ message: 'Username and password are required.' });
        }

        const loginUser = await User.findOne({ email: email, password: password });

        console.log(loginUser);

        if (!loginUser) {
            return res.status(401).json({ success: false, message: 'Invalid credentials.' });
        }

        const payload = {
            email: email,
            admin: false,
        }

        const token = jwt.sign(JSON.stringify(payload), 'to-do-list', {
            algorithm: 'HS256',
        });

        console.log(`User ${email} logged in`);

        if (loginUser) {res.status(200).json({ success: true, token: token, username: email });}
    
    } catch (error) {
        console.error('An error occurred. ', error);
        res.status(500).json({ message: 'A database error occurred.' });
    }
    
}
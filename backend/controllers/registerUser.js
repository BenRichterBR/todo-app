//import model
const User = require('../models/userSchema');

//endpoint logic to register
exports.registerUser = async (req, res) => {
    try { 
        const { email, password } = req.body;

        const registeredUser = await User.create({ email, password });

        res.status(201).json({ success: true, data: registeredUser });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Some error occurred while registering you.' });
    }
};
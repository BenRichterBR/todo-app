//import schema
const ToDo = require('../models/todoSchema');

//endpoint logic to add a todo
exports.createToDo = async (req, res) => {
    try {
        const description = req.body.description;

        const savedToDo = await ToDo.create({ description });

        res.status(201).json({ success: true, data: savedToDo });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Some error occurred while saving the ToDo. '});
    }
};

//endpoint logic to find all todos
exports.findAllToDos = async (req, res) => {
    try {
        const allToDos = await ToDo.find({ status: 'listed' });

        res.status(200).send({ data: allToDos });
    } catch(error) {
        console.error('An error occurred. ' + error);
        res.status(500).json('An error occurred while getting your ToDos.');
    }
};

//endpoint logic to update a todo's description
exports.updateToDo = async (req, res) => {
    try {
        const queryID = req.query.id;

        const description = req.body.description;

        const updatedToDo = await ToDo.findOneAndUpdate(
            { _id: queryID },
            { $set: {description: description} },
            { returnDocument: 'after' },
        );

        if (updatedToDo) {
            res.status(200).json({ success: true, data: updatedToDo });
        } else {
            res.status(404).json({ success: false, message: 'ToDo not updated.' });
        }
    } catch (error) {
        console.error('Something went wrong while updating the ToDo.', error);
        res.status(500).json({ message: 'An error occurred while updating the ToDo.' });
    }
};

//endpoint logic to delete a todo
exports.deleteToDo = async (req, res) => {
    try {
        const queryID = req.query.id;

        const deletedCount = await ToDo.findOneAndDelete(
            { _id: queryID },
            { returnDocument: 'after' },
        );

        if (deletedCount) {
            res.status(200).json({ success: true });
        } else {
            res.status(404).json({ success: false, message: 'Could not delete ToDo.' });
        }
    } catch (error) {
        console.error('Something went wrong while deleting the ToDo.', error);
        res.status(500).json({ message: 'An error occurred while deleting the ToDo.' });
    }
};
//Import Express
let express = require('express');

//Load our environment variables
require('dotenv').config();

//Import models
let User = require('../models/user');

let authenticate = require('../middleware/auth');

//Create a new router
let router = new express.Router();

//CREATE USER - Signup Route
router.post('/users', async (req, res) => {
    let user = new User(req.body);

    try {
        await user.save();
        let token = await user.generateAuthToken();
        res.status(201).send({ user, token });
    }
    catch (error) {
        if (error.code === 11000) {
            return res.status(400).send('Email already exists');
        }
        res.status(400).send(error.message);
    }
});

//LOGIN ROUTE
router.post('/users/login', async (req, res) => {
    try {
        let user = await User.findByCredentials(req.body.email, req.body.password);

        let token = await user.generateAuthToken();

        res.send({ user, token });
    }
    catch (error) {
        res.status(400).send(error);
    }
});

//DISPLAY THE USER THAT IS LOGGED IN
router.get('/users/me', authenticate, async (req, res) => {
    res.send(req.user);
});

//LOGOUT ROUTE
router.post('/users/logout', authenticate, async (req, res) => {
    try {
        req.user.tokens = req.user.tokens.filter((token) => {
            return token.token !== req.token;
        });

        await req.user.save();
        res.send();
    }
    catch (error) {
        res.status(500).send();
    }
});

//LOGOUT ALL - CLEAR THE ARRAY OF TOKENS
router.post('/users/logoutAll', authenticate, async (req, res) => {
    try {
        req.user.tokens = [];

        await req.user.save();
        res.send();
    }
    catch (error) {
        res.status(500).send();
    }
});

//GET ALL USERS
// router.get('/users', authenticate, async (req, res) => {
//     try {
//         let users = await User.find({});
//         res.send(users);
//     }
//     catch (error) {
//         res.status(500).send(error.message);
//     }
// });

//GET A USER BY ID
router.get('/users/:id', async (req, res) => {
    let id = req.params.id;

    try {
        let user = await User.findById(id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        res.send(user);
    }
    catch (error) {
        res.status(400).send(error.message);
    }
});

//UPDATE A USER BY ID
router.patch('/users/:id', async (req, res) => {
    const updates = Object.keys(req.body);

    const allowedUpdates = ['name', 'age', 'email', 'password'];

    const isValidOperation = updates.every((field) => {
        return allowedUpdates.includes(field);
    });

    if (!isValidOperation) {
        return res.status(400).send('Invalid updates! You cannot update _id or __v');
    }

    try {
        let user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        updates.forEach((update) => {
            user[update] = req.body[update];
        });

        await user.save();

        res.send(user);
    }
    catch (error) {
        res.status(400).send(error.message);
    }
});

//DELETE USER BY ID
router.delete('/users/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        res.send(user);
    }
    catch (error) {
        res.status(500).send(error.message);
    }
});

module.exports = router;


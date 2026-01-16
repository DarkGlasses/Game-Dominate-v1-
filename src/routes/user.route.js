const express = require('express');
const app = express.Router();
const controller = require('../controllers/user.controller');

app.get('/',
    // #swagger.tags = ['Users']
    // #swagger.description = 'Get all users.'
    controller.getUsers);

app.get('/:id',
    // #swagger.tags = ['Users']
    // #swagger.description = 'Get user by ID.'
    controller.getUserById);

app.post('/',
    // #swagger.tags = ['Users']
    // #swagger.description = 'Create a new user.'
    controller.createUser);

app.put('/:id',
    // #swagger.tags = ['Users']
    // #swagger.description = 'Update user by ID.'
    controller.updateUser);

app.delete('/:id',
    // #swagger.tags = ['Users']  
    // #swagger.description = 'Delete user by ID.'
    controller.deleteUser);

module.exports = app;
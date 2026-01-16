const express = require('express');
const app = express.Router();
const controller = require('../controllers/game.controller');

app.get('/',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Get all games'
    controller.getGames);

app.get('/by-title',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Get game by title'
    controller.getGameByTitle);

app.get('/by-genre',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Get game by genre'
    controller.getGameByGenre);

app.get('/by-platform',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Get game by platform'
    controller.getGameByPlatform);

app.get('/by-developer',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Get game by developer'
    controller.getGameByDeveloper);

app.get('/by-publisher',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Get game by publisher'
    controller.getGameByPublisher);

app.get('/:id',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Get game by ID'    
    controller.getGameById); 

app.post('/',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Create a new game'
    controller.createGame);

app.put('/:id',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Update a game by ID'
    controller.updateGame);

app.delete('/:id',
    // #swagger.tags = ['Games']
    // #swagger.description = 'Delete a game by ID'
    controller.deleteGame);

app.post('/:id/reviews',
    // #swagger.tags = ['Game Reviews']
    // #swagger.description = 'Create a review for a game'
    controller.createGameReview);

app.get('/:id/reviews',
    // #swagger.tags = ['Game Reviews']
    // #swagger.description = 'Get all reviews for a game'
    controller.getGameReviews);

app.get('/:gameId/reviews/:reviewId',
    // #swagger.tags = ['Game Reviews']
    // #swagger.description = 'Get a specific review for a game by review ID'
    controller.getGameReviewById);

app.put('/:gameId/reviews/:reviewId',
    // #swagger.tags = ['Game Reviews']
    // #swagger.description = 'Update a specific review for a game by review ID'
    controller.updateGameReview);

app.delete('/:gameId/reviews/:reviewId',
    // #swagger.tags = ['Game Reviews']
    // #swagger.description = 'Delete a specific review for a game by review ID'
    controller.deleteGameReview);

module.exports = app;
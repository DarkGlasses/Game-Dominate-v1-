const express = require('express');
const app = express.Router();
const controller = require('../controllers/communityPost.controller');

app.post('/',
    // #swagger.tags = ['Community Posts']
    // #swagger.description = 'Create a community post.'
    controller.createCommunityPost);

app.get('/',
    // #swagger.tags = ['Community Posts']
    // #swagger.description = 'Get all community posts.'
    controller.getCommunityPosts);

app.get('/:id',
    // #swagger.tags = ['Community Posts']
    // #swagger.description = 'Get a community post by ID.'
    controller.getCommunityPostById);

app.put('/:id',
    // #swagger.tags = ['Community Posts']
    // #swagger.description = 'Update a community post by ID.'
    controller.updateCommunityPost);

app.delete('/:id',
    // #swagger.tags = ['Community Posts']
    // #swagger.description = 'Delete a community post by ID.'
    controller.deleteCommunityPost);

app.post('/:postId/comments',
    // #swagger.tags = ['Community comments']
    // #swagger.description = 'Create a comment on a community post.'
    controller.createCommentToPost);

app.put('/:postId/comments/:commentId',
    // #swagger.tags = ['Community comments']
    // #swagger.description = 'Update a comment on a community post.'
    controller.updateCommentToPost);

app.delete('/:postId/comments/:commentId',
    // #swagger.tags = ['Community comments']
    // #swagger.description = 'Delete a comment on a community post.'
    controller.deleteCommentToPost);

app.post('/:postId/comments/replies'
    // #swagger.tags = ['Community comments replies']
    // #swagger.description = 'Create a reply to a comment on a community post.'
    , controller.createReplieToComment);

app.put('/:postId/comments/replies/:replyId',
    // #swagger.tags = ['Community comments replies']
    // #swagger.description = 'Update a reply to a comment on a community post.'
    controller.updateReplieToComment);

app.delete('/:postId/comments/replies/:replyId',
    // #swagger.tags = ['Community comments replies']
    // #swagger.description = 'Delete a reply to a comment on a community post.'
    controller.deleteReplieToComment);

module.exports = app;
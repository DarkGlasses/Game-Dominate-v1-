const prisma = require('../prisma');
const { post } = require('../routes/communityPost.route');

exports.createCommunityPost = async (req, res) => {
    const { userId, title, content } = req.body;

    try {
        const newPost = await prisma.communityPost.create({
            include: { user: {
                select: { id: true, username: true }
            } },
            data: {
                userId,
                title,
                content
            }
    }); 

    res.status(201).json({
        status: 'success',
        message: 'Community post created successfully',
        data: newPost
    });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            status: 'error', 
            message: 'Internal server error' 
        });
    }
};

exports.getCommunityPosts = async (req, res) => {
    const posts = await prisma.communityPost.findMany({
        include: { user: {
            select: { id: true, username: true }
        } }
    });

    try {
        res.status(200).json({
            status: 'success',
            message: 'List of community posts',
            data: posts
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            status: 'error', 
            message: 'Internal server error' 
        });
    }
};

exports.getCommunityPostById = async (req, res) => {
    const postId = Number(req.params.id);

    try {
        const post = await prisma.communityPost.findUnique({
            where: { id: postId },
            include: { 
                user: {
                    select: { id: true, username: true }
                },
                comments: {
                    where: { parentId: null },
                    include: { 
                        user: {
                            select: { id: true, username: true }
                        },
                        replies: { 
                            include: {
                                 user: {
                                    select: { id: true, username: true }
                                } 
                            } 
                        }
                    }
                }
            } 
        });

        res.status(200).json({
            status: 'success',
            message: `Community post with ID : ${postId}`,
            data: post
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            status: 'error', 
            message: 'Internal server error' 
        });
    }
};

exports.updateCommunityPost = async (req, res) => {
    const postId = parseInt(req.params.id);
    const { title, content } = req.body;

    try {
        const updatedPost = await prisma.communityPost.update({
            where: { id: postId },
            data: {
                title,
                content
            },
            include: { user: {
                select: { id: true, username: true
            } }, 
        }});
        
        res.status(200).json({
            status: 'success',
            message: `Community post with ID : ${postId} updated successfully`,
            data: updatedPost
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            status: 'error', 
            message: 'Internal server error' 
        });
    }
};

exports.deleteCommunityPost = async (req, res) => {
    const postId = parseInt(req.params.id);

    try {
        await prisma.communityPost.delete({
            where: { id: postId }
        });
        
        res.status(200).json({
            status: 'success',
            message: `Community post with ID : ${postId} deleted successfully`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            status: 'error', 
            message: 'Internal server error' 
        });
    }
};

exports.createCommentToPost = async (req, res) => {
    const postId = Number(req.params.postId);
    const { userId, content } = req.body;

    if (!content) {
        return res.status(400).json({
             status: 'error', 
             message: 'Content is required' 
        });
    }

    try {
        const newComment = await prisma.comment.create({
            data: {
                postId,
                userId,
                content
            },
            include: { user: {
                select: { id: true, username: true
            } } 
        }});

        res.status(201).json({
            status: 'success',
            message: `Comment added to community post id : ${postId} successfully`,
            data: newComment
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            status: 'error', 
            message: 'Internal server error' });
    }
};

exports.updateCommentToPost = async (req, res) => {
    const comentId = parseInt(req.params.commentId);
    const { content } = req.body;

    try {
        const updatedComment = await prisma.comment.update({
            where: { id: comentId },
            data: { content },
            include: { user: {
                select: { id: true, username: true
            } } 
        }});

        res.status(200).json({
            status: 'success',
            message: `Comment with ID : ${comentId} updated successfully`,
            data: updatedComment
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            status: 'error', 
            message: 'Internal server error' 
        });
    }
};

exports.deleteCommentToPost = async (req, res) => {
    const commentId = parseInt(req.params.commentId);

    try {
        await prisma.comment.delete({
            where: { id: commentId }
        });

        res.status(200).json({
            status: 'success',
            message: `Comment with ID : ${commentId} deleted successfully`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 'error', 
            message: 'Internal server error' 
        });
    }
};

exports.createReplieToComment = async (req, res) => {
    const postId = Number(req.params.postId);
    const { userId, content, parentId } = req.body;

    if (!content) {
        return res.status(400).json({
             status: 'error', 
             message: 'Content is required' 
        });
    }

    try {
        const newReplie = await prisma.comment.create({
            data: {
                postId,
                userId,
                content,
                parentId: parentId || null,
            },
            include: { user: {
                select: { id: true, username: true }
            } },
        });

        res.status(201).json({
            status: 'success',
            message: 'Repyl added to comment post successfully',
            data: newReplie
        });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Internal server error' });
    }
};

exports.updateReplieToComment = async (req, res) => {
    const replyId = Number(req.params.replyId);
    const { content } = req.body;

    if (!Number.isInteger(replyId)) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid reply ID'
        });
    }

    try {
        const reply = await prisma.comment.findUnique({
            where: { id: replyId }
        });

        if (!reply) {
            return res.status(404).json({
                status: 'error',
                message: 'Reply not found'
            });
        }

        const updatedReply = await prisma.comment.update({
            where: { id: replyId },
            data: { content },
            include: {
                user: { select: { id: true, username: true } }
            }
        });

        res.status(200).json({
            status: 'success',
            message: 'Reply updated successfully',
            data: updatedReply
        });

    } catch (error) {
        console.error('UPDATE REPLY ERROR:', error);
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};


exports.deleteReplieToComment = async (req, res) => {
    const replyId = parseInt(req.params.replyId);

    if (!Number.isInteger(replyId)) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid reply ID'
        });
    }

    try {
        await prisma.comment.delete({
            where: { id: replyId }
        });
        
        res.status(200).json({
            status: 'success',
            message: `Replie with ID : ${replyId} deleted successfully`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 'error', 
            message: 'Internal server error' 
        });
    }
};
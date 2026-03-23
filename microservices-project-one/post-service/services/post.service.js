const Post = require('../models/post.models');

const postService = {};

postService.createPost = async (data) => {
    try {
        const { userId, title, content } = data;

        const newPost = await Post.create({
            userId,
            title,
            content
        });

        return {
            message: "New post created",
            data: {
                title: newPost.title,
                content: newPost.content
            }
        };

    } catch (error) {
        throw error;
    }
};

postService.getAllPost = async () => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });

        return {
            message: "All posts fetched",
            data: posts
        };
    } catch (error) {
        throw error;
    }
};

module.exports = postService;
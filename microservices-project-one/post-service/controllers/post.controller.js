const postService = require('../services/post.service');

const postController = {};

postController.createPost = async (req, res) => {
    try {

        console.log("All headers:", req.headers);
        const userId = req.headers['x-user-id']; 

        console.log("thsi is the user id=-=-=-=->", userId)

        const data = {
            userId,
            title: req.body.title,
            content: req.body.content
        };

        const result = await postService.createPost(data);

        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


postController.getAllPost = async (req, res) => {
    try {
        const result = await postService.getAllPost();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = postController;
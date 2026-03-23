const express = require('express');
const router = express.Router();

const postController = require('../controllers/post.controller');


router.post('/create', postController.createPost);
router.get('/all', postController.getAllPost);

module.exports = router;
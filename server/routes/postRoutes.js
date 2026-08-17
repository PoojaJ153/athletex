const express = require('express');
const router = express.Router();
const {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likeUnlikePost,
  addComment,
  getComments,
  deleteComment,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getPosts);
router.post('/', protect, createPost);
router.get('/:id', getPostById);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/like', protect, likeUnlikePost);
router.get('/:id/comments', getComments);
router.post('/:id/comments', protect, addComment);
router.delete('/comments/:id', protect, deleteComment);

module.exports = router;

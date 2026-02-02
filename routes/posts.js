const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// Create post
router.post("/", async (req, res) => {
  const { text, image } = req.body;
  if (!text && !image)
    return res.status(400).json({ message: "Empty post" });

  const post = new Post(req.body);
  await post.save();
  res.json(post);
});

// Get feed
router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// Like
router.put("/:id/like", async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post.likes.includes(req.body.username)) {
    post.likes.push(req.body.username);
    await post.save();
  }
  res.json(post);
});

// Comment
router.put("/:id/comment", async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.comments.push(req.body);
  await post.save();
  res.json(post);
});

module.exports = router;

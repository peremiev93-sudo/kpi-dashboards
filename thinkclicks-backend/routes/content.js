const express = require('express');
const Content = require('../models/Content');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all content
// @route   GET /api/content
// @access  Public
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const type = req.query.type;
    const status = req.query.status || 'published';
    const search = req.query.search;

    let query = { status };
    
    if (type) {
      query.type = type;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const content = await Content.find(query)
      .populate('author', 'name email')
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Content.countDocuments(query);

    res.json({
      content,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get single content by slug
// @route   GET /api/content/:slug
// @access  Public
router.get('/:slug', async (req, res) => {
  try {
    const content = await Content.findOne({ 
      slug: req.params.slug,
      status: 'published'
    }).populate('author', 'name email');

    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }

    // Increment views
    content.views += 1;
    await content.save();

    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create new content
// @route   POST /api/content
// @access  Private/Admin
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const {
      title,
      content,
      excerpt,
      type,
      status,
      featuredImage,
      tags,
      metaTitle,
      metaDescription
    } = req.body;

    const newContent = await Content.create({
      title,
      content,
      excerpt,
      type,
      status,
      author: req.user._id,
      featuredImage,
      tags,
      metaTitle,
      metaDescription
    });

    const populatedContent = await Content.findById(newContent._id)
      .populate('author', 'name email');

    res.status(201).json(populatedContent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update content
// @route   PUT /api/content/:id
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const content = await Content.findById(req.params.id);

    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }

    const {
      title,
      content: contentBody,
      excerpt,
      type,
      status,
      featuredImage,
      tags,
      metaTitle,
      metaDescription
    } = req.body;

    content.title = title || content.title;
    content.content = contentBody || content.content;
    content.excerpt = excerpt || content.excerpt;
    content.type = type || content.type;
    content.status = status || content.status;
    content.featuredImage = featuredImage || content.featuredImage;
    content.tags = tags || content.tags;
    content.metaTitle = metaTitle || content.metaTitle;
    content.metaDescription = metaDescription || content.metaDescription;

    const updatedContent = await content.save();
    const populatedContent = await Content.findById(updatedContent._id)
      .populate('author', 'name email');

    res.json(populatedContent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete content
// @route   DELETE /api/content/:id
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const content = await Content.findById(req.params.id);

    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }

    await content.remove();
    res.json({ message: 'Content removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get admin content (all statuses)
// @route   GET /api/content/admin/all
// @access  Private/Admin
router.get('/admin/all', protect, authorize('admin'), async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const type = req.query.type;
    const status = req.query.status;
    const search = req.query.search;

    let query = {};
    
    if (type) {
      query.type = type;
    }
    
    if (status) {
      query.status = status;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    const content = await Content.find(query)
      .populate('author', 'name email')
      .sort({ updatedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Content.countDocuments(query);

    res.json({
      content,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
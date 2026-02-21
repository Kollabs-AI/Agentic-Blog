import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import * as controller from '../controllers/blog.controller.js';

const router = Router();

// API rate limiting (60 requests per minute)
const apiRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // 60 requests per minute per IP
  message: {
    success: false,
    error: 'Too many requests, please slow down',
    statusCode: 429,
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * GET /api/blog/feed
 * Get all published blog posts
 */
router.get('/feed', apiRateLimit, controller.getFeed);

/**
 * GET /api/blog/posts/:slug
 * Get a single blog post by slug
 */
router.get('/posts/:slug', apiRateLimit, controller.getPost);

/**
 * GET /api/blog/search?q=query&tag=typescript&category=Engineering
 * Search blog posts with filters
 */
router.get('/search', apiRateLimit, controller.search);

/**
 * GET /api/blog/tags
 * Get all tags with post counts
 */
router.get('/tags', apiRateLimit, controller.getTags);

/**
 * GET /api/blog/resume-context
 * Get blog content for resume context integration
 */
router.get('/resume-context', apiRateLimit, controller.getResumeContext);

export default router;

import type { Request, Response, NextFunction } from 'express';
import * as blogService from '../services/blog.service.js';
import { SearchQuerySchema, SlugParamSchema } from '../schemas/blog.js';
import { ApiError } from '../middleware/error-handler.js';
import { config } from '../lib/config.js';
import {
  toBlogPostDTO,
  toBlogPostDetailDTO,
  toBlogResumeContextDTO,
  type TagDTO,
} from '../dto/blog.dto.js';

/**
 * GET /api/blog/feed
 * Returns all published blog posts
 */
export async function getFeed(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const posts = await blogService.getAllPublished();
    const dtos = posts.map((post) => toBlogPostDTO(post, config.FRONTEND_URL));

    res.json({
      success: true,
      data: dtos,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/blog/posts/:slug
 * Returns a single blog post by slug with full content
 */
export async function getPost(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { slug } = SlugParamSchema.parse(req.params);

    const post = await blogService.getBySlug(slug);

    if (!post) {
      throw new ApiError(404, 'Blog post not found');
    }

    const dto = toBlogPostDetailDTO(post, config.FRONTEND_URL);

    res.json({
      success: true,
      data: dto,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/blog/search?q=query&tag=typescript&category=Engineering
 * Search blog posts with optional filters
 */
export async function search(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const params = SearchQuerySchema.parse(req.query);

    const posts = await blogService.search(params);
    const dtos = posts.map((post) => toBlogPostDTO(post, config.FRONTEND_URL));

    res.json({
      success: true,
      data: dtos,
      meta: {
        total: dtos.length,
        filters: params,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/blog/tags
 * Returns all tags with post counts
 */
export async function getTags(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const tags = await blogService.getAllTags();

    res.json({
      success: true,
      data: tags,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/blog/resume-context
 * Returns blog content formatted for resume context integration
 */
export async function getResumeContext(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const context = await blogService.getResumeContext();
    const dto = toBlogResumeContextDTO(context, config.FRONTEND_URL);

    res.json({
      success: true,
      data: dto,
    });
  } catch (error) {
    next(error);
  }
}

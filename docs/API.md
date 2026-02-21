# API Reference

Base URL: `http://localhost:3001/api/blog`

## Endpoints

### GET /feed

Get all published blog posts.

**Query Parameters:**
- `lang` (optional): Language code (`en` or `es`)
- `limit` (optional): Number of posts to return
- `offset` (optional): Pagination offset

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "clx...",
      "slug": "my-post",
      "title": "My Post",
      "excerpt": "Post excerpt",
      "publishedAt": "2026-02-21T00:00:00.000Z",
      "readingTime": "5 min",
      "tags": ["React", "TypeScript"],
      "coverImage": "https://..."
    }
  ]
}
```

### GET /posts/:slug

Get a single blog post by slug.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clx...",
    "slug": "my-post",
    "title": "My Post",
    "mdxContent": "# Hello\n\nThis is MDX content...",
    "publishedAt": "2026-02-21T00:00:00.000Z",
    "views": 42,
    "tags": ["React"],
    "technologies": ["TypeScript"],
    "keyTakeaways": ["Learn something new"]
  }
}
```

### GET /search

Search blog posts with filters.

**Query Parameters:**
- `q`: Search query (searches title, excerpt, content)
- `tag`: Filter by tag
- `category`: Filter by category
- `technology`: Filter by technology
- `lang`: Language (`en` or `es`)

**Response:**
```json
{
  "success": true,
  "data": [...],
  "count": 5
}
```

### GET /tags

Get all tags with post counts.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "tag": "React",
      "count": 3
    },
    {
      "tag": "TypeScript",
      "count": 5
    }
  ]
}
```

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 404
}
```

## Rate Limiting

API is rate limited to 60 requests per minute per IP.

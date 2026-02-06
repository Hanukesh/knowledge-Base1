# Knowledge Base Backend - API Documentation

## Overview

Complete REST API for the Knowledge Base application. Built with Node.js, Express, and MongoDB.

**Base URL**: `http://localhost:5000/api`

**Status**: ✅ Production Ready

---

## Table of Contents

1. [Authentication](#authentication)
2. [Response Format](#response-format)
3. [Public Endpoints](#public-endpoints)
4. [Admin Endpoints](#admin-endpoints)
5. [Error Codes](#error-codes)
6. [Examples](#examples)

---

## Authentication

Currently, all endpoints are publicly accessible. Future versions will include JWT authentication.

---

## Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "article": { ... }
}
```

### Error Response
```json
{
  "error": "Error message description",
  "status": 400
}
```

### HTTP Status Codes
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

---

## Public Endpoints

### 1. Get Published Articles

**Endpoint**: `GET /articles/published`

**Description**: Retrieve all published articles

**Query Parameters**: None

**Response**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Article Title",
    "content": "Article content here...",
    "createdBy": "Author Name",
    "role": "Trainer",
    "tags": ["tag1", "tag2"],
    "status": "published",
    "views": 45,
    "likes": 12,
    "createdAt": "2026-02-05T10:30:00.000Z",
    "updatedAt": "2026-02-05T10:30:00.000Z"
  }
]
```

**Example**:
```bash
curl http://localhost:5000/api/articles/published
```

---

### 2. Get Article by ID

**Endpoint**: `GET /articles/:id`

**Description**: Get a single article by ID (increments view count)

**Parameters**:
- `id` (string, required): Article MongoDB ID

**Response**:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Article Title",
  "content": "...",
  "views": 46,
  ...
}
```

**Example**:
```bash
curl http://localhost:5000/api/articles/507f1f77bcf86cd799439011
```

---

### 3. Search Articles

**Endpoint**: `GET /articles/search`

**Description**: Search articles by keyword

**Query Parameters**:
- `q` (string, required): Search query

**Response**: Array of matching articles

**Example**:
```bash
curl "http://localhost:5000/api/articles/search?q=tutorial"
```

**Search Coverage**:
- Article titles
- Article content
- Tags
- Author names

---

### 4. Like Article

**Endpoint**: `PATCH /articles/:id/like`

**Description**: Increment like count for an article

**Parameters**:
- `id` (string, required): Article MongoDB ID

**Response**:
```json
{
  "message": "Article liked",
  "likes": 13
}
```

**Example**:
```bash
curl -X PATCH http://localhost:5000/api/articles/507f1f77bcf86cd799439011/like
```

---

### 5. Health Check

**Endpoint**: `GET /health`

**Description**: Check if API is running

**Response**:
```json
{
  "status": "OK",
  "message": "Knowledge Base Backend is running"
}
```

**Example**:
```bash
curl http://localhost:5000/api/health
```

---

## Admin Endpoints

### 1. Get All Articles

**Endpoint**: `GET /articles`

**Description**: Get all articles (draft + published)

**Query Parameters**:
- `status` (string, optional): Filter by status
  - `"all"` - All articles (default)
  - `"published"` - Published only
  - `"draft"` - Draft only
  - `"archived"` - Archived only
- `sortBy` (string, optional): Sort order
  - `"createdAt"` - By creation date (default, newest first)
  - `"views"` - By view count (highest first)
  - `"likes"` - By like count (highest first)

**Response**: Array of articles

**Examples**:
```bash
# All articles
curl http://localhost:5000/api/articles

# Published only
curl "http://localhost:5000/api/articles?status=published"

# Draft articles sorted by views
curl "http://localhost:5000/api/articles?status=draft&sortBy=views"
```

---

### 2. Create Article

**Endpoint**: `POST /articles/create`

**Description**: Create a new article (saved as draft)

**Request Body**:
```json
{
  "title": "Article Title",
  "content": "Detailed article content",
  "createdBy": "Author Name",
  "role": "Trainer",
  "tags": ["tag1", "tag2"]
}
```

**Response** (Status: 201):
```json
{
  "message": "Article created as draft",
  "article": { ... }
}
```

**Validation Rules**:
- `title`: Required, max 200 characters
- `content`: Required, minimum 10 characters
- `createdBy`: Optional, defaults to "Admin"
- `role`: Optional, must be "Trainer", "Developer", "Manager", or "Other"
- `tags`: Optional array or comma-separated string

**Example**:
```bash
curl -X POST http://localhost:5000/api/articles/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Article",
    "content": "This is my first article with excellent content!",
    "createdBy": "John Doe",
    "role": "Developer",
    "tags": ["tutorial", "javascript"]
  }'
```

---

### 3. Update Article

**Endpoint**: `PUT /articles/:id`

**Description**: Update an existing article

**Parameters**:
- `id` (string, required): Article MongoDB ID

**Request Body** (all optional):
```json
{
  "title": "Updated Title",
  "content": "Updated content",
  "status": "published",
  "tags": ["new-tag"]
}
```

**Response**:
```json
{
  "message": "Article updated successfully",
  "article": { ... }
}
```

**Example**:
```bash
curl -X PUT http://localhost:5000/api/articles/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "status": "published"
  }'
```

---

### 4. Delete Article

**Endpoint**: `DELETE /articles/:id`

**Description**: Delete an article permanently

**Parameters**:
- `id` (string, required): Article MongoDB ID

**Response**:
```json
{
  "message": "Article deleted successfully",
  "article": { ... }
}
```

**Example**:
```bash
curl -X DELETE http://localhost:5000/api/articles/507f1f77bcf86cd799439011
```

---

### 5. Toggle Article Status

**Endpoint**: `PATCH /articles/toggle-status/:id`

**Description**: Toggle between draft and published status

**Parameters**:
- `id` (string, required): Article MongoDB ID

**Response**:
```json
{
  "message": "Article published",
  "article": { ... }
}
```

**Behavior**:
- Draft → Published
- Published → Draft

**Example**:
```bash
curl -X PATCH http://localhost:5000/api/articles/507f1f77bcf86cd799439011/toggle-status
```

---

### 6. Get Statistics

**Endpoint**: `GET /articles/stats/overview`

**Description**: Get article statistics

**Response**:
```json
{
  "totalArticles": 10,
  "publishedArticles": 8,
  "draftArticles": 2,
  "totalViews": 234,
  "totalLikes": 56
}
```

**Example**:
```bash
curl http://localhost:5000/api/articles/stats/overview
```

---

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Article created |
| 400 | Bad Request | Invalid request data |
| 404 | Not Found | Article not found |
| 500 | Server Error | Internal server error |

### Error Response Example
```json
{
  "error": "Title and content are required",
  "status": 400
}
```

---

## Examples

### Complete Workflow

**1. Create Article**
```bash
curl -X POST http://localhost:5000/api/articles/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learning React",
    "content": "React is a powerful JavaScript library for building UIs...",
    "createdBy": "Jane Developer",
    "role": "Developer",
    "tags": ["react", "javascript", "frontend"]
  }'
```

Response includes `article._id` (e.g., "507f1f77bcf86cd799439011")

**2. Update Article**
```bash
curl -X PUT http://localhost:5000/api/articles/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Updated content with more details...",
    "tags": ["react", "javascript", "frontend", "updated"]
  }'
```

**3. Publish Article**
```bash
curl -X PATCH http://localhost:5000/api/articles/507f1f77bcf86cd799439011/toggle-status
```

**4. Get Published Articles**
```bash
curl http://localhost:5000/api/articles/published
```

**5. Search for Article**
```bash
curl "http://localhost:5000/api/articles/search?q=React"
```

**6. Like Article**
```bash
curl -X PATCH http://localhost:5000/api/articles/507f1f77bcf86cd799439011/like
```

**7. View Article**
```bash
curl http://localhost:5000/api/articles/507f1f77bcf86cd799439011
```

---

## Best Practices

1. **Error Handling**: Always check HTTP status codes
2. **Rate Limiting**: Implement client-side request throttling
3. **Caching**: Cache published articles client-side
4. **Search**: Use full-text search for better performance
5. **Pagination**: For large datasets, implement pagination

---

## Data Models

### Article Schema
```javascript
{
  _id: ObjectId,           // MongoDB ID
  title: String,           // Article title (required)
  content: String,         // Article content (required)
  createdBy: String,       // Author name
  role: String,            // Author role
  tags: [String],          // Tag array
  status: String,          // "draft", "published", "archived"
  views: Number,           // View counter
  likes: Number,           // Like counter
  createdAt: Date,         // Creation timestamp
  updatedAt: Date          // Last update timestamp
}
```

---

## Rate Limiting (Future)

Recommended limits:
- Public endpoints: 100 requests/minute
- Admin endpoints: 500 requests/minute

---

## Authentication (Future)

When implemented, API will use JWT tokens:
```javascript
Authorization: Bearer <token>
```

---

## Versioning

- **Current Version**: 1.0.0
- **API Version**: v1
- **Status**: Production Ready ✅

Future versions will be at `/api/v2/`, etc.

---

## Support

For issues or questions:
1. Check API examples above
2. Verify MongoDB is connected
3. Review error messages
4. Check server logs

---

**API Documentation Complete! 📚**

For quick setup, see `QUICKSTART.md`

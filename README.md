# CommunityHub API - Week 10
## Author
- **Name:** Sharleen Salma
- **GitHub:** s7085751-afk
- **Date:** 11/05/2026

# Description

CommunityHub API provides endpoints for managing posts and users with full CRUD operations, query filtering, sorting, pagination, and comments.

# Technologies Used

- Node.js
- Express.js
- dotenv

# Installation

bash
npm install

# Running the server
## Development mode (with auto-reload)
npm run dev

## Production mode
npm start

 Server runs on http://localhost:3000 by default.

# API End points
## Health Check
| Method | Endpoint      | Description      |
| ------ | ------------- | ---------------- |
| GET    | `/api/health` | Check API status |

## Posts
| Method | Endpoint              | Description                           |
| ------ | --------------------- | ------------------------------------- |
| GET    | `/api/posts`          | Get all posts (supports query params) |
| GET    | `/api/posts/:id`      | Get single post                       |
| POST   | `/api/posts`          | Create new post                       |
| PUT    | `/api/posts/:id`      | Update post                           |
| DELETE | `/api/posts/:id`      | Delete post                           |
| PATCH  | `/api/posts/:id/like` | Like a post                           |

## Query Parameters(GET?api/posts)
| Param    | Description      | Example                          |
| -------- | ---------------- | -------------------------------- |
| `author` | Filter by author | `?author=john`                   |
| `search` | Search in title  | `?search=node`                   |
| `sort`   | Sort results     | `?sort=newest` / `?sort=popular` |
| `page`   | Page number      | `?page=1`                        |
| `limit`  | Items per page   | `?limit=10`                      |

## Comments
| Method | Endpoint                             | Description       |
| ------ | ------------------------------------ | ----------------- |
| GET    | `/api/posts/:id/comments`            | Get post comments |
| POST   | `/api/posts/:id/comments`            | Add comment       |
| DELETE | `/api/posts/:id/comments/:commentId` | Delete comment    |

## Users
| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| GET    | `/api/users`     | Get all users   |
| GET    | `/api/users/:id` | Get single user |
| POST   | `/api/users`     | Create user     |
| PUT    | `/api/users/:id` | Update user     |
| DELETE | `/api/users/:id` | Delete user     |

# Project structure
src/
├── routes/           # Route definitions
├── controllers/      # Business logic
├── middleware/       # Logger, validation, error handler
├── data/             # In-memory data store
└── app.js            # Express app configuration
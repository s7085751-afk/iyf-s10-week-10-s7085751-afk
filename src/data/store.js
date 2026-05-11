let posts = [
    {
        id: 1,
        title: "Getting Started with Node.js",
        content: "Node.js is a JavaScript runtime built on Chrome's V8 engine...",
        author: "John Doe",
        createdAt: "2026-01-15T10:00:00Z",
        likes: 10,
        comments: []
    },
    {
        id: 2,
        title: "Express.js Fundamentals",
        content: "Express is a minimal and flexible Node.js web application framework...",
        author: "Jane Smith",
        createdAt: "2026-01-16T14:30:00Z",
        likes: 15,
        comments: []
    }
];

let users = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" }
];

let nextPostId = 3;
let nextUserId = 3;
let nextCommentId = 1;

module.exports = {
    posts,
    users,
    nextPostId,
    nextUserId,
    nextCommentId
};
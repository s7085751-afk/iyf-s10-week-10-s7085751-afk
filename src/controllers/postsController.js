const store = require('../data/store');

const getAllPosts = (req, res) => {
    const { author, search, sort, page = 1, limit = 10 } = req.query;

    let result = [...store.posts];

    // Filter by author
    if (author) {
        result = result.filter(post =>
            post.author.toLowerCase().includes(author.toLowerCase())
        );
    }

    // Search in title
    if (search) {
        result = result.filter(post =>
            post.title.toLowerCase().includes(search.toLowerCase())
        );
    }

    // Sort
    if (sort === 'newest') {
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sort === 'oldest') {
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sort === 'popular') {
        result.sort((a, b) => b.likes - a.likes);
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedResult = result.slice(startIndex, endIndex);

    res.json({
        posts: paginatedResult,
        pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: result.length,
            pages: Math.ceil(result.length / limit)
        }
    });
};

const getPostById = (req, res) => {
    const post = store.posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post);
};

const createPost = (req, res) => {
    const { title, content, author, tags } = req.body;

    const newPost = {
        id: store.nextPostId++,
        title,
        content,
        author,
        tags: tags || [],
        createdAt: new Date().toISOString(),
        likes: 0,
        comments: []
    };

    store.posts.push(newPost);
    res.status(201).json(newPost);
};

const updatePost = (req, res) => {
    const id = parseInt(req.params.id);
    const postIndex = store.posts.findIndex(p => p.id === id);

    if (postIndex === -1) {
        return res.status(404).json({ error: 'Post not found' });
    }

    const { title, content, tags } = req.body;

    store.posts[postIndex] = {
        ...store.posts[postIndex],
        title: title || store.posts[postIndex].title,
        content: content || store.posts[postIndex].content,
        tags: tags || store.posts[postIndex].tags,
        updatedAt: new Date().toISOString()
    };

    res.json(store.posts[postIndex]);
};

const deletePost = (req, res) => {
    const id = parseInt(req.params.id);
    const postIndex = store.posts.findIndex(p => p.id === id);

    if (postIndex === -1) {
        return res.status(404).json({ error: 'Post not found' });
    }

    store.posts.splice(postIndex, 1);
    res.status(204).send();
};

const likePost = (req, res) => {
    const post = store.posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    post.likes++;
    res.json(post);
};

// Comments
const getComments = (req, res) => {
    const post = store.posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post.comments);
};

const createComment = (req, res) => {
    const post = store.posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    const { content, author } = req.body;

    if (!content || !author) {
        return res.status(400).json({ error: 'Content and author are required' });
    }

    const comment = {
        id: store.nextCommentId++,
        content,
        author,
        createdAt: new Date().toISOString()
    };

    post.comments.push(comment);
    res.status(201).json(comment);
};

const deleteComment = (req, res) => {
    const post = store.posts.find(p => p.id === parseInt(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    const commentIndex = post.comments.findIndex(c => c.id === parseInt(req.params.commentId));

    if (commentIndex === -1) {
        return res.status(404).json({ error: 'Comment not found' });
    }

    post.comments.splice(commentIndex, 1);
    res.status(204).send();
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost,
    getComments,
    createComment,
    deleteComment
};
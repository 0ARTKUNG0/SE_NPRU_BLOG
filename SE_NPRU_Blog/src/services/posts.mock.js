const POSTS_STORAGE_KEY = 'se_npru_blog_posts';

// Initial mock posts
const initialPosts = [
  {
    id: '1',
    title: 'Getting Started with React and Vite',
    summary: 'Learn how to build modern web applications using React with Vite for lightning-fast development.',
    content: 'React combined with Vite provides an excellent development experience. Vite offers instant server start, lightning-fast HMR (Hot Module Replacement), and optimized builds. In this post, we will explore how to set up a React project with Vite and leverage its powerful features for building modern web applications.',
    author: 'admin',
    cover: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    createdAt: new Date('2024-12-01T10:00:00').toISOString(),
    updatedAt: new Date('2024-12-01T10:00:00').toISOString()
  },
  {
    id: '2',
    title: 'Mastering TailwindCSS for Rapid UI Development',
    summary: 'Discover the power of utility-first CSS with TailwindCSS and how it can speed up your frontend development.',
    content: 'TailwindCSS is a utility-first CSS framework that allows you to build custom designs without leaving your HTML. It provides low-level utility classes that let you build completely custom designs without ever leaving your HTML. Learn how to leverage Tailwind\'s responsive design system and create beautiful, maintainable user interfaces.',
    author: 'developer',
    cover: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=400&fit=crop',
    createdAt: new Date('2024-12-03T14:30:00').toISOString(),
    updatedAt: new Date('2024-12-03T14:30:00').toISOString()
  },
  {
    id: '3',
    title: 'Building Responsive Layouts with DaisyUI',
    summary: 'Explore DaisyUI components and learn how to create beautiful, responsive layouts with minimal effort.',
    content: 'DaisyUI is a component library built on top of TailwindCSS that provides pre-designed components like buttons, cards, modals, and more. It helps you build professional-looking interfaces quickly while maintaining the flexibility of Tailwind. This guide will show you how to use DaisyUI components effectively in your projects.',
    author: 'admin',
    cover: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
    createdAt: new Date('2024-12-05T09:15:00').toISOString(),
    updatedAt: new Date('2024-12-05T09:15:00').toISOString()
  },
  {
    id: '4',
    title: 'State Management in Modern React Applications',
    summary: 'Understanding different approaches to state management in React, from useState to Context API.',
    content: 'State management is crucial in React applications. From simple component state with useState to global state management with Context API, there are various approaches to manage your application state. This post explores different state management patterns and when to use each approach for optimal application architecture.',
    author: 'developer',
    cover: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
    createdAt: new Date('2024-12-07T16:45:00').toISOString(),
    updatedAt: new Date('2024-12-07T16:45:00').toISOString()
  }
];

// Initialize posts in localStorage if not exists
const initializePosts = () => {
  const existingPosts = localStorage.getItem(POSTS_STORAGE_KEY);
  if (!existingPosts) {
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(initialPosts));
  }
};

export const postsService = {
  // Initialize posts on first load
  init() {
    initializePosts();
  },

  // Get all posts (sorted by creation date, newest first)
  getAllPosts() {
    const postsJson = localStorage.getItem(POSTS_STORAGE_KEY);
    const posts = postsJson ? JSON.parse(postsJson) : [];
    return posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  // Get single post by ID
  getPostById(id) {
    const posts = this.getAllPosts();
    return posts.find(post => post.id === id);
  },

  // Create new post
  createPost(postData, currentUser) {
    const posts = this.getAllPosts();
    
    const newPost = {
      id: Date.now().toString(),
      title: postData.title,
      summary: postData.summary,
      content: postData.content,
      cover: postData.cover || '',
      author: currentUser?.username || 'anonymous',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    posts.push(newPost);
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    return newPost;
  },

  // Update existing post
  updatePost(id, postData) {
    const posts = this.getAllPosts();
    const index = posts.findIndex(post => post.id === id);
    
    if (index === -1) {
      throw new Error('Post not found');
    }

    posts[index] = {
      ...posts[index],
      title: postData.title,
      summary: postData.summary,
      content: postData.content,
      cover: postData.cover || posts[index].cover,
      updatedAt: new Date().toISOString()
    };

    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    return posts[index];
  },

  // Delete post
  deletePost(id) {
    const posts = this.getAllPosts();
    const filteredPosts = posts.filter(post => post.id !== id);
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(filteredPosts));
  },

  // Check if user is post owner
  isPostOwner(post, currentUser) {
    if (!post || !currentUser) return false;
    return post.author === currentUser.username;
  }
};

// Initialize on module load
postsService.init();

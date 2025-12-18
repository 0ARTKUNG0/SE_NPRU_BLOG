import React, { useState } from "react"; 
import Post from "./Post";

const Home = () => {
    const [Posts, setPosts] = useState([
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
    ]);
    
    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {Posts.map((post, index) => (
                <Post PostDetail={post} index={index} key={post.id}/>
            ))}
        </div>
    );
};

export default Home;
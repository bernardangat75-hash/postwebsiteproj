"use client";

import { useState, useEffect } from "react";
import { Post } from "../types/post";

import {
  getPosts as fetchPosts,
  createPost as addPost,
  updatePost as editPost,
  deletePost as removePost
} from "../services/postService";

export function usePosts() {

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // GET POSTS
  async function loadPosts() {

    try {
      const data = await fetchPosts();
      setPosts(data);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  // CREATE POST
  async function addNewPost(title: string, content: string) {

    const newPost = await addPost(title, content);

    setPosts(previousPosts => [...previousPosts, newPost]);
  }

  // UPDATE POST
  async function updateExistingPost(
    id: number,
    title: string,
    content: string
  ) {

    const updatedPost = await editPost(id, title, content);

    setPosts(previousPosts =>
      previousPosts.map(post =>
        post.id === id ? updatedPost : post
      )
    );
  }

  // DELETE POST
  async function deleteExistingPost(id: number) {

    await removePost(id);

    setPosts(previousPosts =>
      previousPosts.filter(post => post.id !== id)
    );
  }

  return {
    posts,
    loading,
    addNewPost,
    updateExistingPost,
    deleteExistingPost
  };
}
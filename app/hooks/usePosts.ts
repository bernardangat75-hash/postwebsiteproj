
"use client";

import { useState, useEffect } from "react";
import { Post } from "../types/post";

import {
  getPosts as fetchPosts,
  createPost as addPost,
  updatePost as editPost,
  deletePost as removePost,
  uploadPostImage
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

  // CREATE POST WITH OPTIONAL IMAGE
  async function addNewPost(
    title: string,
    content: string,
    imageFile?: File | null
  ) {
    let newPost = await addPost(title, content);

    if (imageFile) {
      newPost = await uploadPostImage(newPost.id, imageFile);
    }

    setPosts(previousPosts => [...previousPosts, newPost]);
  }

  // UPDATE POST WITH OPTIONAL NEW IMAGE
  async function updateExistingPost(
    id: number,
    title: string,
    content: string,
    imageFile?: File | null
  ) {
    let updatedPost = await editPost(id, title, content);

    if (imageFile) {
      updatedPost = await uploadPostImage(id, imageFile);
    }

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

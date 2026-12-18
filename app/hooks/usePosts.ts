
"use client";

import { useState, useEffect, useCallback } from "react";
import { Post, PostFormSchema } from "../types/post";

import {
  getPosts as fetchPosts,
  createPost as addPost,
  updatePost as editPost,
  deletePost as removePost,
  uploadPostImage,
  upvotePost as sendUpvote,
  downvotePost as sendDownvote,
} from "../services/postService";

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  // CREATE POST WITH OPTIONAL IMAGE
  async function addNewPost(
    title: string,
    content: string,
    imageFile?: File | null,
  ) {
    const parsed = PostFormSchema.parse({ title, content, imageFile });
    setError(null);

    let newPost = await addPost(parsed.title, parsed.content);

    if (parsed.imageFile) {
      newPost = await uploadPostImage(newPost.id, parsed.imageFile);
    }

    setPosts((previousPosts) => [...previousPosts, newPost]);
  }

  // UPDATE POST WITH OPTIONAL NEW IMAGE
  async function updateExistingPost(
    id: number,
    title: string,
    content: string,
    imageFile?: File | null,
  ) {
    const parsed = PostFormSchema.parse({ title, content, imageFile });
    setError(null);

    let updatedPost = await editPost(id, parsed.title, parsed.content);

    if (parsed.imageFile) {
      updatedPost = await uploadPostImage(id, parsed.imageFile);
    }

    setPosts((previousPosts) =>
      previousPosts.map((post) => (post.id === id ? updatedPost : post)),
    );
  }

  // DELETE POST
  async function deleteExistingPost(id: number) {
    setError(null);
    await removePost(id);

    setPosts((previousPosts) => previousPosts.filter((post) => post.id !== id));
  }

  // UPVOTE POST
  async function upvoteExistingPost(id: number) {
    setError(null);

    const updatedPost = await sendUpvote(id);

    setPosts((previousPosts) =>
      previousPosts.map((post) =>
        post.id === id ? updatedPost : post,
      ),
    );
  }

  // DOWNVOTE POST
  async function downvoteExistingPost(id: number) {
    setError(null);

    const updatedPost = await sendDownvote(id);

    setPosts((previousPosts) =>
      previousPosts.map((post) =>
        post.id === id ? updatedPost : post,
      ),
    );
  }

  return {
    posts,
    loading,
    error,
    addNewPost,
    updateExistingPost,
    deleteExistingPost,
    upvoteExistingPost,
    downvoteExistingPost,
  };
}

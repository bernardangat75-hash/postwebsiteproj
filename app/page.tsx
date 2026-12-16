
"use client";

import { useState, useEffect } from "react";


type Post = {
  id: number;
  title: string;
  content: string;
};

export default function Home() {

 const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/posts";

  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  
  useEffect(() => {

    async function getPosts() {

      try {

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to get posts");
        }

        const data: Post[] = await response.json();

        setPosts(data);

      } catch (error) {

        console.error("Error getting posts:", error);

      }

    }

    getPosts();

  }, []);

  
  function clearForm() {

    setTitle("");
    setContent("");
    setEditingId(null);

  }

  
  async function createPost() {

    if (title.trim() === "" || content.trim() === "") {
      alert("Please enter a title and content.");
      return;
    }

    try {

      const response = await fetch(API_URL, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          title: title,
          content: content
        })

      });

      if (!response.ok) {
        throw new Error("Failed to create post");
      }

      const newPost: Post = await response.json();

      setPosts([...posts, newPost]);

      clearForm();

      alert("Post created successfully!");

    } catch (error) {

      console.error("Error creating post:", error);
      alert("Unable to create post. Check your backend connection.");

    }

  }

  
  function editPost(post: Post) {

    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);

  }

  
  async function updatePost() {

    if (title.trim() === "" || content.trim() === "") {
      alert("Please enter a title and content.");
      return;
    }

    if (editingId === null) return;

    try {

      const response = await fetch(`${API_URL}/${editingId}`, {

        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          title: title,
          content: content
        })

      });

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      const updatedPost: Post = await response.json();

      setPosts(posts.map(post =>
        post.id === editingId ? updatedPost : post
      ));

      clearForm();

      alert("Post updated successfully!");

    } catch (error) {

      console.error("Error updating post:", error);
      alert("Unable to update post.");

    }

  }

  
  async function deletePost(id: number) {

    if (!confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {

      const response = await fetch(`${API_URL}/${id}`, {

        method: "DELETE"

      });

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      setPosts(posts.filter(post => post.id !== id));

      alert("Post deleted successfully!");

    } catch (error) {

      console.error("Error deleting post:", error);
      alert("Unable to delete post.");

    }

  }

  // WEBSITE DESIGN
  return (

    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto">

        <h1 className="text-3xl font-bold mb-6 text-red-500">
          My Posts
        </h1>

        {/* CREATE / UPDATE FORM */}

        <div className="bg-white p-5 rounded-lg shadow mb-6">

          <h2 className="text-xl font-bold mb-4 text-black">
            {editingId !== null ? "Edit Post" : "Create a Post"}
          </h2>

          {/* TITLE */}

          <input
            type="text"
            className="w-full border p-3 rounded mb-3 text-black"
            placeholder="Enter post title..."
            value={title}
            maxLength={100}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* CONTENT */}

          <textarea
            className="w-full border p-3 rounded mb-3 text-black"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          {/* PUBLISH / UPDATE BUTTON */}

          <button
            onClick={editingId !== null ? updatePost : createPost}
            className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600"
          >
            {editingId !== null ? "Update Post" : "Publish"}
          </button>

          {/* CANCEL BUTTON */}

          {editingId !== null && (

            <button
              onClick={clearForm}
              className="bg-gray-500 text-white px-5 py-2 rounded ml-2"
            >
              Cancel
            </button>

          )}

        </div>

        {/* DISPLAY POSTS */}

        <h2 className="text-xl font-bold mb-4 text-black">
          All Posts ({posts.length})
        </h2>

        {posts.map((post) => (

          <div
            key={post.id}
            className="bg-white p-5 rounded-lg shadow mb-4"
          >

            <h3 className="text-xl font-bold text-black mb-2">
              {post.title}
            </h3>

            <p className="mb-4 text-gray-700">
              {post.content}
            </p>

            {/* EDIT BUTTON */}

            <button
              onClick={() => editPost(post)}
              className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
            >
              Edit
            </button>

            {/* DELETE BUTTON */}

            <button
              onClick={() => deletePost(post.id)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Delete
            </button>

          </div>

        ))}

        {posts.length === 0 && (

          <p className="text-gray-500 text-center">
            No posts available yet.
          </p>

        )}

      </div>

    </main>

  );

}

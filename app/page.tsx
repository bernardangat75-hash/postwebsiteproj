
"use client";

import { useState } from "react";

// Define the structure of a post
type Post = {
  id: number;
  content: string;
};

export default function Home() {

  const [posts, setPosts] = useState<Post[]>([]);
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // CREATE POST
  function createPost() {

    if (content.trim() === "") {
      return;
    }

    const newPost: Post = {
      id: Date.now(),
      content: content
    };

    setPosts([...posts, newPost]);
    setContent("");
  }

  // EDIT POST
  function editPost(post: Post) {

    setEditingId(post.id);
    setContent(post.content);

  }

  // UPDATE POST
  function updatePost() {

    if (content.trim() === "") {
      return;
    }

    setPosts(posts.map(post =>
      post.id === editingId
        ? { ...post, content: content }
        : post
    ));

    setEditingId(null);
    setContent("");
  }

  // DELETE POST
  function deletePost(id: number) {

    setPosts(posts.filter(post => post.id !== id));

  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto">

        <h1 className="text-3xl font-bold mb-6 text-red-500">
          My Posts
        </h1>

        <div className="bg-white p-5 rounded-lg shadow mb-6">

          <textarea
            className="w-full border p-3 rounded mb-3 text-blue-500"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            onClick={editingId !== null ? updatePost : createPost}
            className="bg-blue-500 text-white px-5 py-2 rounded"
          >
            {editingId !== null ? "Update Post" : "Publish"}
          </button>

        </div>

        {posts.map((post) => (

          <div
            key={post.id}
            className="bg-white p-5 rounded-lg shadow mb-4"
          >

            <p className="mb-4 text-black">
              {post.content}
            </p>

            <button
              onClick={() => editPost(post)}
              className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
            >
              Edit
            </button>

            <button
              onClick={() => deletePost(post.id)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </main>
  );
}

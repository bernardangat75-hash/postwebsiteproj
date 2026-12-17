"use client";

import { useState } from "react";

import { Post } from "./types/post";
import { usePosts } from "./hooks/usePosts";

import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

export default function Home() {

  const {
    posts,
    loading,
    addNewPost,
    updateExistingPost,
    deleteExistingPost
  } = usePosts();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);

  // CLEAR FORM
  function clearForm() {
    setTitle("");
    setContent("");
    setEditingId(null);
  }

  // CREATE / UPDATE
  async function handleSubmit() {

    if (title.trim() === "" || content.trim() === "") {
      alert("Please enter a title and content.");
      return;
    }

    try {

      if (editingId !== null) {

        await updateExistingPost(editingId, title, content);

        alert("Post updated successfully!");

      } else {

        await addNewPost(title, content);

        alert("Post created successfully!");

      }

      clearForm();

    } catch (error) {

      console.error(error);
      alert("Something went wrong.");

    }
  }

  // SELECT POST FOR EDITING
  function handleEdit(post: Post) {

    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);

  }

  // DELETE POST
  async function handleDelete(id: number) {

    if (!confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {

      await deleteExistingPost(id);

      if (editingId === id) {
        clearForm();
      }

      alert("Post deleted successfully!");

    } catch (error) {

      console.error(error);
      alert("Unable to delete post.");

    }
  }

  // WEBSITE DESIGN
  return (

    <main className="min-h-screen bg-yellow-100 p-8">

      <div className="max-w-xl mx-auto">

        <h1 className="text-3xl font-bold mb-6 text-voilot-600">
          My Posts
        </h1>

        <PostForm
          title={title}
          content={content}
          editing={editingId !== null}
          setTitle={setTitle}
          setContent={setContent}
          onSubmit={handleSubmit}
          onCancel={clearForm}
        />

        {loading ? (

          <p className="text-center text-gray-500">
            Loading posts...
          </p>

        ) : (

          <PostList
            posts={posts}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        )}

      </div>

    </main>

  );
}
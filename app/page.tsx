
"use client";

import { useState, useEffect } from "react";

import { Post } from "./types/post";
import { usePosts } from "./hooks/usePosts";

import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

import { getPostImageUrl } from "./services/postService";

export default function Home() {
  const {
  posts,
  loading,
  addNewPost,
  updateExistingPost,
  deleteExistingPost,
  upvoteExistingPost,
  downvoteExistingPost
} = usePosts();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);

  // SELECTED IMAGE
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [selectedImagePreview, setSelectedImagePreview] =
    useState<string | null>(null);

  // CREATE IMAGE PREVIEW
  useEffect(() => {
    if (!imageFile) {
      setSelectedImagePreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setSelectedImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  // GET CURRENT EDITING POST
  const editingPost = posts.find(post => post.id === editingId);

  const imagePreview = selectedImagePreview ||
    (editingPost?.imageUrl
      ? getPostImageUrl(editingPost.imageUrl)
      : null);

  // CLEAR FORM
  function clearForm() {
    setTitle("");
    setContent("");
    setImageFile(null);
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
        await updateExistingPost(
          editingId,
          title,
          content,
          imageFile
        );

        alert("Post updated successfully!");
      } else {
        await addNewPost(
          title,
          content,
          imageFile
        );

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
    setImageFile(null);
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

  return (
    <main className="min-h-screen bg-yellow-100 p-8">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-6 text-blue-600">
          MY POSTS
        </h1>

        <PostForm
          title={title}
          content={content}
          editing={editingId !== null}
          setTitle={setTitle}
          setContent={setContent}
          onSubmit={handleSubmit}
          onCancel={clearForm}
          imageFile={imageFile}
          setImageFile={setImageFile}
          imagePreview={imagePreview}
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
  onUpvote={upvoteExistingPost}
  onDownvote={downvoteExistingPost}
/>
        )}

      </div>
    </main>
  );
}


"use client";

import { useState, useEffect } from "react";
import { Post, PostFormValues } from "./types/post";
import { usePosts } from "./hooks/usePosts";

import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import { getPostImageUrl } from "./services/postService";

export default function Home() {
  const {
    posts,
    loading,
    error,
    addNewPost,
    updateExistingPost,
    deleteExistingPost,
    upvoteExistingPost,
    downvoteExistingPost,
  } = usePosts();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  // IMAGE PREVIEW
  const [selectedImagePreview, setSelectedImagePreview] =
    useState<string | null>(null);

  useEffect(() => {
    if (!imageFile) {
      setSelectedImagePreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setSelectedImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  // FIND POST BEING EDITED
  const editingPost = posts.find(
    (post) => post.id === editingId
  );

  const imagePreview =
    selectedImagePreview ||
    (editingPost?.imageUrl
      ? getPostImageUrl(editingPost.imageUrl)
      : null);

  // CLEAR FORM
  function clearForm() {
    setEditingId(null);
    setImageFile(null);
  }

  // CREATE OR UPDATE POST
  async function handleSubmit(data: PostFormValues) {
    try {
      if (editingId !== null) {
        await updateExistingPost(
          editingId,
          data.title,
          data.content,
          data.imageFile
        );

        alert("Post updated successfully!");
      } else {
        await addNewPost(
          data.title,
          data.content,
          data.imageFile
        );

        alert("Post created successfully!");
      }

      clearForm();
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  }

  // EDIT POST
  function handleEdit(post: Post) {
    setEditingId(post.id);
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

  // UPVOTE
  async function handleUpvote(id: number) {
    try {
      await upvoteExistingPost(id);
    } catch (error) {
      console.error(error);
      alert("Unable to upvote post.");
    }
  }

  // DOWNVOTE
  async function handleDownvote(id: number) {
    try {
      await downvoteExistingPost(id);
    } catch (error) {
      console.error(error);
      alert("Unable to downvote post.");
    }
  }

  return (
    <main className="min-h-screen bg-yellow-100 p-8">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-6 text-blue-600">
          My Posts
        </h1>

        {/* POST FORM - REACT HOOK FORM */}
        <PostForm
          title={editingPost?.title || ""}
          content={editingPost?.content || ""}
          editing={editingId !== null}
          setTitle={() => { }}
          setContent={() => { }}
          onSubmit={handleSubmit}
          onCancel={clearForm}
          imageFile={imageFile}
          setImageFile={setImageFile}
          imagePreview={imagePreview}
        />

        {error && (
          <p className="text-red-600 font-medium mb-4">
            {error}
          </p>
        )}

        {loading ? (
          <p className="text-center text-gray-500">
            Loading posts...
          </p>
        ) : (
          <PostList
            posts={posts}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onUpvote={handleUpvote}
            onDownvote={handleDownvote}
          />
        )}

      </div>
    </main>
  );
}

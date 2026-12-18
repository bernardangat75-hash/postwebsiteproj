
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Post, PostFormValues } from "./types/post";
import { usePosts } from "./hooks/usePosts";

import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import { getPostImageUrl } from "./services/postService";

import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

// POSTS DASHBOARD
function PostsDashboard() {
  const router = useRouter();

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

  // LOGOUT
  function handleLogout() {
    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      sessionStorage.removeItem("isLoggedIn");
      router.replace("/login");
    }
  }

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

        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-blue-600">
            My Posts
          </h1>

          <Button
            onClick={handleLogout}
            className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </Button>
        </div>

        {/* POST FORM - REACT HOOK FORM */}
        <PostForm
          title={editingPost?.title || ""}
          content={editingPost?.content || ""}
          editing={editingId !== null}
          setTitle={() => {}}
          setContent={() => {}}
          onSubmit={handleSubmit}
          onCancel={clearForm}
          imageFile={imageFile}
          setImageFile={setImageFile}
          imagePreview={imagePreview}
        />

        {/* ERROR MESSAGE */}
        {error && (
          <p className="text-red-600 font-medium mb-4">
            {error}
          </p>
        )}

        {/* POST LIST */}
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

// HOMEPAGE LOGIN PROTECTION
export default function Home() {
  const router = useRouter();

  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
      router.replace("/login");
    } else {
      setAuthorized(true);
    }

    setChecking(false);
  }, [router]);

  // SHOW LOADING WHILE CHECKING LOGIN
  if (checking || !authorized) {
    return (
      <main className="min-h-screen bg-yellow-100 flex items-center justify-center">
        <p className="text-blue-700 font-semibold">
          Checking login...
        </p>
      </main>
    );
  }

  return <PostsDashboard />;
}

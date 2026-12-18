
import { Post, PostsListSchema, PostSchema } from "../types/post";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/posts";

// Backend address without /posts
const API_BASE_URL = API_URL.replace(/\/posts\/?$/, "");

// GET POSTS
export async function getPosts(): Promise<Post[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to get posts");
  }

  const json = await response.json();
  return PostsListSchema.parse(json);
}

// CREATE POST
export async function createPost(
  title: string,
  content: string,
): Promise<Post> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content }),
  });

  if (!response.ok) {
    throw new Error("Failed to create post");
  }

  const json = await response.json();
  return PostSchema.parse(json);
}

// UPLOAD POST IMAGE
export async function uploadPostImage(
  id: number,
  file: File,
): Promise<Post> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/${id}/image`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload image");
  }

  const json = await response.json();
  return PostSchema.parse(json);
}

// UPDATE POST
export async function updatePost(
  id: number,
  title: string,
  content: string,
): Promise<Post> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content }),
  });

  if (!response.ok) {
    throw new Error("Failed to update post");
  }

  const json = await response.json();
  return PostSchema.parse(json);
}

// DELETE POST
export async function deletePost(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete post");
  }
}

// UPVOTE POST
export async function upvotePost(id: number): Promise<Post> {
  const response = await fetch(`${API_URL}/${id}/upvote`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Failed to upvote post");
  }

  const json = await response.json();
  return PostSchema.parse(json);
}

// DOWNVOTE POST
export async function downvotePost(id: number): Promise<Post> {
  const response = await fetch(`${API_URL}/${id}/downvote`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Failed to downvote post");
  }

  const json = await response.json();
  return PostSchema.parse(json);
}

// GET IMAGE URL
export function getPostImageUrl(imageUrl: string): string {
  if (imageUrl.startsWith("http")) {
    return imageUrl;
  }

  return `${API_BASE_URL}${imageUrl}`;
}

export type { Post };

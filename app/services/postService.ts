import { Post } from "../types/post";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/posts";

// GET POSTS
export async function getPosts(): Promise<Post[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to get posts");
  }

  return response.json();
}

// CREATE POST
export async function createPost(
  title: string,
  content: string
): Promise<Post> {

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, content })
  });

  if (!response.ok) {
    throw new Error("Failed to create post");
  }

  return response.json();
}

// UPDATE POST
export async function updatePost(
  id: number,
  title: string,
  content: string
): Promise<Post> {

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, content })
  });

  if (!response.ok) {
    throw new Error("Failed to update post");
  }

  return response.json();
}

// DELETE POST
export async function deletePost(id: number): Promise<void> {

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete post");
  }
}
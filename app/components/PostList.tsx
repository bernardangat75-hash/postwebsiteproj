import type { Post } from "../types/post";

type PostListProps = {
  posts: Post[];

  onEdit: (post: Post) => void;
  onDelete: (id: number) => void;
};

export default function PostList({
  posts,
  onEdit,
  onDelete
}: PostListProps) {

  return (

    <div>

      <h2 className="text-xl font-bold mb-4 text-black">
        All Posts ({posts.length})
      </h2>

      {posts.map((post) => (

        <div
          key={post.id}
          className="bg-violet-700 p-5 rounded-lg shadow mb-4"
        >

          <h3 className="text-xl font-bold text-white mb-2">
            {post.title}
          </h3>

          <p className="mb-4 text-gray-700">
            {post.content}
          </p>

          <button
            onClick={() => onEdit(post)}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg mr-2 border-2 border-yellow-700"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(post.id)}
            className="bg-red-500 text-white px-4 py-2 rounded-lg border-2 border-red-700"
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

  );
}
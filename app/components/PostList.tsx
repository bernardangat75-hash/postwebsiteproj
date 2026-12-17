
import type { Post } from "../types/post";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { getPostImageUrl } from "../services/postService";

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
    <div className="space-y-5">

      {/* POST HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">
          All Posts
        </h2>

        <span className="bg-blue-100 text-blue-400 px-4 py-1 rounded-full text-sm font-semibold">
          {posts.length} Posts
        </span>
      </div>

      {posts.length === 0 ? (

        <Card className="border-dashed border-2">
          <CardContent className="py-12 text-center">
            <p className="text-gray-500 text-lg font-medium">
              No posts available yet.
            </p>

            <p className="text-gray-400 text-sm mt-1">
              Create your first post using the form above!
            </p>
          </CardContent>
        </Card>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {posts.map((post) => (

            <Card
              key={post.id}
              className="bg-blue-500 border-none shadow-lg hover:shadow-xl transition-shadow"
            >

              {/* POST TITLE */}
              <CardHeader>
                <CardTitle className="text-xl font-bold text-white break-words">
                  {post.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3">

                {/* POST CONTENT */}
                <p className="text-yellow-100 whitespace-pre-wrap break-words">
                  {post.content}
                </p>

                {/* POST IMAGE */}
                {post.imageUrl && (
                  <img
                    src={getPostImageUrl(post.imageUrl)}
                    alt={post.title}
                    className="w-full max-h-72 object-cover rounded-lg border-2 border-yellow-400"
                  />
                )}

              </CardContent>

              {/* ACTION BUTTONS */}
              <CardFooter className="flex gap-2">

                <Button
                  onClick={() => onEdit(post)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white"
                >
                  Edit
                </Button>

                <Button
                  onClick={() => onDelete(post.id)}
                  variant="destructive"
                >
                  Delete
                </Button>

              </CardFooter>

            </Card>

          ))}

        </div>

      )}

    </div>
  );
}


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
    onUpvote: (id: number) => void;
    onDownvote: (id: number) => void;
};

export default function PostList({
    posts,
    onEdit,
    onDelete,
    onUpvote,
    onDownvote
}: PostListProps) {

    return (
        <div className="space-y-5">

            {/* POST HEADER */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-blue-600">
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

                <div className="grid grid-cols-1 gap-5">

                    {posts.map((post) => (

                        <Card
                            key={post.id}
                            className="bg-blue-500 border-none shadow-lg hover:shadow-xl transition-shadow h-[450px] flex flex-col overflow-hidden"
                        >

                            {/* POST TITLE */}
                            <CardHeader className="shrink-0">
                                <CardTitle className="text-xl font-bold text-white break-words">
                                    {post.title}
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">

                                {/* POST IMAGE */}
                                {post.imageUrl && (
                                    <div className="w-full flex justify-center items-center shrink-0">
                                        <img
                                            src={getPostImageUrl(post.imageUrl)}
                                            alt={post.title}
                                            className="max-w-full max-h-64 w-auto h-auto object-contain rounded-lg border-2 border-yellow-400"
                                        />
                                    </div>
                                )}

                                {/* POST CONTENT / COMMENT */}
                                <p className="text-yellow-100 whitespace-pre-wrap break-words overflow-y-auto flex-1 min-h-0">
                                    {post.content}
                                </p>

                            </CardContent>

                            {/* VOTING AND ACTION BUTTONS */}
                            <CardFooter className="flex flex-wrap items-center justify-between gap-2 shrink-0">

                                <div className="flex items-center gap-2">

                                    {/* UPVOTE */}
                                    <Button
                                        type="button"
                                        onClick={() => onUpvote(post.id)}
                                        className="bg-green-600 hover:bg-green-700 text-white"
                                    >
                                        ▲ Upvote
                                    </Button>

                                    {/* DOWNVOTE */}
                                    <Button
                                        type="button"
                                        onClick={() => onDownvote(post.id)}
                                        className="bg-red-600 hover:bg-red-700 text-white"
                                    >
                                        ▼ Downvote
                                    </Button>

                                    {/* VOTE SCORE */}
                                    <span className="bg-white text-black px-3 py-2 rounded-md font-bold">
                                        {post.votes ?? 0}
                                    </span>

                                </div>

                                {/* EDIT AND DELETE */}
                                <div className="flex gap-2">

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

                                </div>

                            </CardFooter>

                        </Card>

                    ))}

                </div>

            )}

        </div>
    );
}

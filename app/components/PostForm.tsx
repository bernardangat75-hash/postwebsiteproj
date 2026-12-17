
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PostFormProps = {
  title: string;
  content: string;
  editing: boolean;

  setTitle: (value: string) => void;
  setContent: (value: string) => void;

  onSubmit: () => void;
  onCancel: () => void;
};

export default function PostForm({
  title,
  content,
  editing,
  setTitle,
  setContent,
  onSubmit,
  onCancel
}: PostFormProps) {

  return (
    <Card className="bg-yellow-300 border-none shadow-lg mb-6">
      
      <CardHeader>
        <CardTitle className="text-xl font-bold text-black">
          {editing ? "Edit Post" : "Create a Post"}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">

        <Input
          type="text"
          placeholder="Enter post title..."
          value={title}
          maxLength={100}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-white text-black"
        />

        <Textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="bg-white text-black min-h-28"
        />

        <div className="flex gap-2">

          <Button
            onClick={onSubmit}
            className="bg-blue-500 hover:bg-blue-600"
          >
            {editing ? "Update Post" : "Publish"}
          </Button>

          {editing && (
            <Button
              onClick={onCancel}
              variant="secondary"
            >
              Cancel
            </Button>
          )}

        </div>

      </CardContent>
    </Card>
  );
}

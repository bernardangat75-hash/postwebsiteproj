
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

  imageFile: File | null;
  setImageFile: (file: File | null) => void;
  imagePreview: string | null;
};

export default function PostForm({
  title,
  content,
  editing,
  setTitle,
  setContent,
  onSubmit,
  onCancel,
  imageFile,
  setImageFile,
  imagePreview
}: PostFormProps) {

  return (
    <Card className="bg-yellow-300 border-none shadow-lg mb-6">

      <CardHeader>
        <CardTitle className="text-xl font-bold text-black">
          {editing ? "Edit Post" : "Create a Post"}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">

        {/* POST TITLE */}
        <Input
          type="text"
          placeholder="Enter post title..."
          value={title}
          maxLength={100}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-white text-black"
        />

        {/* POST CONTENT */}
        <Textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="bg-white text-black min-h-28"
        />

        {/* IMAGE UPLOAD */}
        <div className="space-y-2">

          <label className="text-sm font-semibold text-black">
            Add an Image
          </label>

          <Input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setImageFile(file);
            }}
            className="bg-white text-black cursor-pointer"
          />

          {/* IMAGE PREVIEW */}
          {imagePreview && (
            <div className="space-y-2">

              <p className="text-sm font-semibold text-black">
                {imageFile ? "Selected Image:" : "Current Image:"}
              </p>

              <img
                src={imagePreview}
                alt="Post preview"
                className="w-full max-h-64 object-cover rounded-lg border-2 border-yellow-500"
              />

            </div>
          )}

          {/* REMOVE SELECTED IMAGE */}
          {imageFile && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setImageFile(null)}
            >
              Remove Selected Image
            </Button>
          )}

        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-2">

          <Button
            type="button"
            onClick={onSubmit}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            {editing ? "Update Post" : "Publish"}
          </Button>

          {editing && (
            <Button
              type="button"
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

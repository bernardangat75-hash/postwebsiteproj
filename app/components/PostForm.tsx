"use client";

import { useState } from "react";
import { MAX_TITLE_LENGTH, PostFormSchema } from "../types/post";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

type FormErrors = {
  title?: string;
  content?: string;
  imageFile?: string;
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
  imagePreview,
}: PostFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});

  const handleFormSubmit = () => {
    const result = PostFormSchema.safeParse({
      title,
      content,
      imageFile,
    });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        title: fieldErrors.title?.[0],
        content: fieldErrors.content?.[0],
        imageFile: fieldErrors.imageFile?.[0],
      });
      return;
    }

    setErrors({});
    onSubmit();
  };

  return (
    <Card className="bg-yellow-300 border-none shadow-lg mb-6">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-black">
          {editing ? "Edit Post" : "Create a Post"}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* POST TITLE */}
        <div className="space-y-1">
          <Input
            type="text"
            placeholder="Enter post title..."
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) {
                setErrors((prev) => ({ ...prev, title: undefined }));
              }
            }}
            className="bg-white text-black"
          />
          <div className="flex items-center justify-between gap-2">
            {errors.title ? (
              <p className="text-sm font-medium text-red-700">{errors.title}</p>
            ) : (
              <span />
            )}
            <span
              className={`text-xs font-medium ${
                title.trim().length > MAX_TITLE_LENGTH
                  ? "text-red-700 font-bold"
                  : "text-black/70"
              }`}
            >
              {title.trim().length}/{MAX_TITLE_LENGTH}
            </span>
          </div>
        </div>

        {/* POST CONTENT */}
        <div className="space-y-1">
          <Textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (errors.content) {
                setErrors((prev) => ({ ...prev, content: undefined }));
              }
            }}
            className="bg-white text-black min-h-28"
          />
          {errors.content && (
            <p className="text-sm font-medium text-red-700">{errors.content}</p>
          )}
        </div>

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
              if (errors.imageFile) {
                setErrors((prev) => ({ ...prev, imageFile: undefined }));
              }
            }}
            className="bg-white text-black cursor-pointer"
          />
          {errors.imageFile && (
            <p className="text-sm font-medium text-red-700">
              {errors.imageFile}
            </p>
          )}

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
              onClick={() => {
                setImageFile(null);
                setErrors((prev) => ({ ...prev, imageFile: undefined }));
              }}
            >
              Remove Selected Image
            </Button>
          )}
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={handleFormSubmit}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            {editing ? "Update Post" : "Publish"}
          </Button>

          {editing && (
            <Button
              type="button"
              onClick={() => {
                setErrors({});
                onCancel();
              }}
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

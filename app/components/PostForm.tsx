
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  MAX_TITLE_LENGTH,
  PostFormSchema,
  PostFormValues,
} from "../types/post";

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

  onSubmit: (data: PostFormValues) => void;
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
  imagePreview,
}: PostFormProps) {
  const [selectedImagePreview, setSelectedImagePreview] =
    useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<PostFormValues>({
    resolver: zodResolver(PostFormSchema),
    defaultValues: {
      title,
      content,
      imageFile: null,
    },
  });

  // Update form when editing a different post
  useEffect(() => {
    reset({
      title,
      content,
      imageFile: null,
    });
  }, [title, content, reset]);

  // Watch the title for its character counter
  const currentTitle = watch("title") || "";

  // Create an image preview when a new file is selected
  useEffect(() => {
    if (!imageFile) {
      setSelectedImagePreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setSelectedImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  const displayedImage = selectedImagePreview || imagePreview;

  const submitForm = (data: PostFormValues) => {
    onSubmit(data);
  };

  const titleField = register("title");
  const contentField = register("content");

  return (
    <Card className="bg-yellow-300 border-none shadow-lg mb-6">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-black">
          {editing ? "Edit Post" : "Create a Post"}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <form onSubmit={handleSubmit(submitForm)} className="space-y-3">

          {/* POST TITLE */}
          <div className="space-y-1">
            <Input
              {...titleField}
              placeholder="Enter post title..."
              onChange={(e) => {
                titleField.onChange(e);
                setTitle(e.target.value);
              }}
              className="bg-white text-black"
            />

            <div className="flex items-center justify-between gap-2">
              {errors.title ? (
                <p className="text-sm font-medium text-red-700">
                  {errors.title.message}
                </p>
              ) : (
                <span />
              )}

              <span
                className={`text-xs font-medium ${
                  currentTitle.trim().length > MAX_TITLE_LENGTH
                    ? "text-red-700 font-bold"
                    : "text-black/70"
                }`}
              >
                {currentTitle.trim().length}/{MAX_TITLE_LENGTH}
              </span>
            </div>
          </div>

          {/* POST CONTENT */}
          <div className="space-y-1">
            <Textarea
              {...contentField}
              placeholder="What's on your mind?"
              onChange={(e) => {
                contentField.onChange(e);
                setContent(e.target.value);
              }}
              className="bg-white text-black min-h-28"
            />

            {errors.content && (
              <p className="text-sm font-medium text-red-700">
                {errors.content.message}
              </p>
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
                setValue("imageFile", file, {
                  shouldValidate: true,
                });
              }}
              className="bg-white text-black cursor-pointer"
            />

            {errors.imageFile && (
              <p className="text-sm font-medium text-red-700">
                {errors.imageFile.message}
              </p>
            )}

            {/* IMAGE PREVIEW */}
            {displayedImage && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-black">
                  {imageFile ? "Selected Image:" : "Current Image:"}
                </p>

                <img
                  src={displayedImage}
                  alt="Post preview"
                  className="w-full max-h-64 object-contain rounded-lg border-2 border-yellow-500"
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
                  setValue("imageFile", null, {
                    shouldValidate: true,
                  });
                }}
              >
                Remove Selected Image
              </Button>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-2">
            <Button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              {editing ? "Update Post" : "Publish"}
            </Button>

            {editing && (
              <Button
                type="button"
                onClick={() => {
                  reset({
                    title: "",
                    content: "",
                    imageFile: null,
                  });
                  setImageFile(null);
                  onCancel();
                }}
                variant="secondary"
              >
                Cancel
              </Button>
            )}
          </div>

        </form>
      </CardContent>
    </Card>
  );
}

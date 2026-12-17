"use client";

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

    <div className="bg-violet-700 p-5 rounded-lg shadow mb-6">

      <h2 className="text-xl font-bold mb-4 text-black">
        {editing ? "Edit Post" : "Create a Post"}
      </h2>

      <input
        type="text"
        placeholder="Enter post title..."
        value={title}
        maxLength={100}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-3 rounded mb-3 text-black"
      />

      <textarea
        placeholder="What's on your mind?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border p-3 rounded mb-3 text-black"
      />

      <button
        onClick={onSubmit}
        className="bg-blue-500 text-white px-5 py-2 rounded-lg border-2 border-blue-700 hover:bg-blue-600"
      >
        {editing ? "Update Post" : "Publish"}
      </button>

      {editing && (

        <button
          onClick={onCancel}
          className="bg-gray-500 text-white px-5 py-2 rounded-lg ml-2 border-2 border-gray-700"
        >
          Cancel
        </button>

      )}

    </div>

  );
}
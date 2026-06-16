/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Heading3, 
  Undo2, 
  Redo2 
} from "lucide-react";

interface TipTapEditorProps {
  content: string;
  onChange: (newContent: string) => void;
}

export default function TipTapEditor({ content, onChange }: TipTapEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: content,
    editorProps: {
      attributes: {
        class: "prose prose-sm max-w-none focus:outline-none p-4 min-h-[150px] text-slate-800 text-xs md:text-sm leading-relaxed",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // Keep editor content in sync with external updates (like AI generated docs)
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) {
    return (
      <div className="w-full min-h-[150px] bg-slate-50 rounded-xl border border-slate-200 animate-pulse flex items-center justify-center text-xs text-slate-400">
        Memuat Editor Teks...
      </div>
    );
  }

  return (
    <div className="border border-slate-200/80 rounded-xl overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-500/30 focus-within:border-indigo-500/70 transition-all shadow-3xs">
      {/* Sleek Premium Toolbar */}
      <div className="bg-slate-50 border-b border-slate-200/80 px-2 py-1.5 flex flex-wrap items-center gap-1">
        {/* Bold */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-1.5 rounded transition-all cursor-pointer flex items-center justify-center ${
            editor.isActive("bold")
              ? "bg-indigo-100 text-indigo-700 font-bold"
              : "hover:bg-slate-200/70 text-slate-550"
          }`}
          title="Tebal (Bold)"
        >
          <Bold className="w-4 h-4" />
        </button>

        {/* Italic */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-1.5 rounded transition-all cursor-pointer flex items-center justify-center ${
            editor.isActive("italic")
              ? "bg-indigo-100 text-indigo-700 font-bold"
              : "hover:bg-slate-200/70 text-slate-550"
          }`}
          title="Miring (Italic)"
        >
          <Italic className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-slate-200 mx-1" />

        {/* Heading 3 */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`p-1.5 rounded transition-all cursor-pointer flex items-center justify-center ${
            editor.isActive("heading", { level: 3 })
              ? "bg-indigo-100 text-indigo-700 font-bold"
              : "hover:bg-slate-200/70 text-slate-550"
          }`}
          title="Judul Kecil (Heading 3)"
        >
          <Heading3 className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-slate-200 mx-1" />

        {/* Bullet List */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-1.5 rounded transition-all cursor-pointer flex items-center justify-center ${
            editor.isActive("bulletList")
              ? "bg-indigo-100 text-indigo-700 font-bold"
              : "hover:bg-slate-200/70 text-slate-550"
          }`}
          title="Daftar Simbol (Bullet List)"
        >
          <List className="w-4 h-4" />
        </button>

        {/* Ordered List */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-1.5 rounded transition-all cursor-pointer flex items-center justify-center ${
            editor.isActive("orderedList")
              ? "bg-indigo-100 text-indigo-700 font-bold"
              : "hover:bg-slate-200/70 text-slate-550"
          }`}
          title="Daftar Angka (Ordered List)"
        >
          <ListOrdered className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-slate-200 mx-1" />

        {/* Undo */}
        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className="p-1.5 rounded hover:bg-slate-200/70 disabled:opacity-40 text-slate-550 disabled:hover:bg-transparent cursor-pointer flex items-center justify-center"
          title="Urungkan (Undo)"
        >
          <Undo2 className="w-4 h-4" />
        </button>

        {/* Redo */}
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className="p-1.5 rounded hover:bg-slate-200/70 disabled:opacity-40 text-slate-550 disabled:hover:bg-transparent cursor-pointer flex items-center justify-center"
          title="Ulangi (Redo)"
        >
          <Redo2 className="w-4 h-4" />
        </button>
      </div>

      {/* Editor Content Area */}
      <EditorContent editor={editor} />
    </div>
  );
}

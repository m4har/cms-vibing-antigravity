"use client"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { type Editor } from "@tiptap/react"
import {
    Bold,
    Code,
    Heading1,
    Heading2,
    Italic,
    List,
    ListOrdered,
    Quote,
    Redo,
    Strikethrough,
    Undo,
} from "lucide-react"

type ToolbarProps = {
    editor: Editor | null
}

export function Toolbar({ editor }: ToolbarProps) {
    if (!editor) {
        return null
    }

    return (
        <div className="border-b border-neutral-800 bg-neutral-900/50 p-2 flex flex-wrap gap-1">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBold().run()}
                disabled={!editor.can().chain().focus().toggleBold().run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("bold") && "bg-neutral-800 text-primary"
                )}
            >
                <Bold className="h-4 w-4" />
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                disabled={!editor.can().chain().focus().toggleItalic().run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("italic") && "bg-neutral-800 text-primary"
                )}
            >
                <Italic className="h-4 w-4" />
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleStrike().run()}
                disabled={!editor.can().chain().focus().toggleStrike().run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("strike") && "bg-neutral-800 text-primary"
                )}
            >
                <Strikethrough className="h-4 w-4" />
            </Button>
            
            <div className="w-px h-6 bg-neutral-800 mx-1 self-center" />

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("heading", { level: 1 }) && "bg-neutral-800 text-primary"
                )}
            >
                <Heading1 className="h-4 w-4" />
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("heading", { level: 2 }) && "bg-neutral-800 text-primary"
                )}
            >
                <Heading2 className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-neutral-800 mx-1 self-center" />

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("bulletList") && "bg-neutral-800 text-primary"
                )}
            >
                <List className="h-4 w-4" />
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("orderedList") && "bg-neutral-800 text-primary"
                )}
            >
                <ListOrdered className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-neutral-800 mx-1 self-center" />

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("blockquote") && "bg-neutral-800 text-primary"
                )}
            >
                <Quote className="h-4 w-4" />
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                className={cn(
                    "h-8 w-8 p-0 rounded-none",
                    editor.isActive("codeBlock") && "bg-neutral-800 text-primary"
                )}
            >
                <Code className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-neutral-800 mx-1 self-center" />

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().chain().focus().undo().run()}
                className="h-8 w-8 p-0 rounded-none"
            >
                <Undo className="h-4 w-4" />
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().redo().run()}
                disabled={!editor.can().chain().focus().redo().run()}
                className="h-8 w-8 p-0 rounded-none"
            >
                <Redo className="h-4 w-4" />
            </Button>
        </div>
    )
}

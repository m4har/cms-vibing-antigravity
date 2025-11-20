"use client"
import Typography from "@tiptap/extension-typography"
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { Toolbar } from "./toolbar"

type TiptapEditorProps = {
    content: string
    onChange: (content: string) => void
}

export function TiptapEditor({ content, onChange }: TiptapEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3],
                },
            }),
            Typography,
        ],
        content: content,
        editorProps: {
            attributes: {
                class: "prose prose-invert prose-neutral max-w-none min-h-[300px] p-4 focus:outline-none",
            },
        },
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML())
        },
        immediatelyRender: false,
    })

    return (
        <div className="border border-neutral-700 bg-neutral-950">
            <Toolbar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    )
}

"use client"
import { TiptapEditor } from "@/components/editor/tiptap-editor"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function NewArticlePage() {
    const [title, setTitle] = useState("")
    const [slug, setSlug] = useState("")
    const [excerpt, setExcerpt] = useState("")
    const [content, setContent] = useState("")
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const { data: session } = authClient.useSession()

    // Simple slug generator
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value
        setTitle(val)
        setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!session) {
            alert("Unauthorized")
            return
        }
        setLoading(true)

        try {
            const res = await fetch('/api/articles/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, slug, excerpt, content })
            })

            if (!res.ok) throw new Error("Failed to create")
            
            router.push('/dashboard/content') // Updated redirect
        } catch (error) {
            console.error(error)
            alert("Failed to create article")
        } finally {
            setLoading(false)
        }
    }

    if (!session) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="text-center font-mono text-muted-foreground">
                    ACCESS DENIED. AUTHENTICATION REQUIRED.
                </div>
            </div>
        )
    }

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <Card className="border-neutral-800 bg-neutral-900/30 rounded-none">
                <CardHeader>
                    <CardTitle className="font-mono uppercase tracking-widest">New Data Entry</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input 
                                id="title" 
                                value={title} 
                                onChange={handleTitleChange} 
                                className="rounded-none bg-neutral-950 border-neutral-700"
                                required
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="slug">Slug (Auto-generated)</Label>
                            <Input 
                                id="slug" 
                                value={slug} 
                                onChange={(e) => setSlug(e.target.value)} 
                                className="rounded-none bg-neutral-950 border-neutral-700 font-mono text-xs"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="excerpt">Excerpt</Label>
                            <Input 
                                id="excerpt" 
                                value={excerpt} 
                                onChange={(e) => setExcerpt(e.target.value)} 
                                className="rounded-none bg-neutral-950 border-neutral-700"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="content">Content</Label>
                            <TiptapEditor content={content} onChange={setContent} />
                        </div>

                        <Button 
                            type="submit" 
                            className="w-full rounded-none font-mono uppercase tracking-widest"
                            disabled={loading}
                        >
                            {loading ? "Processing..." : "Submit Entry"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

"use client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Edit, PlusCircle, Trash2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

type Article = {
    id: string;
    title: string;
    excerpt: string | null;
    slug: string;
    publishedAt: Date | null;
};

export default function ContentDashboardPage() {
    const [articles, setArticles] = useState<Article[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const res = await fetch('/api/articles')
                if (res.ok) {
                    const data = await res.json()
                    setArticles(data)
                }
            } catch (error) {
                console.error("Failed to fetch articles", error)
            } finally {
                setLoading(false)
            }
        }
        fetchArticles()
    }, [])

    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold font-mono uppercase tracking-tighter">Content Management</h1>
                    <p className="text-muted-foreground font-mono text-sm tracking-widest uppercase">MANAGE ARTICLES</p>
                </div>
                <Link href="/dashboard/content/new">
                    <Button className="font-mono uppercase tracking-wider rounded-none gap-2">
                        <PlusCircle className="w-4 h-4" />
                        New Entry
                    </Button>
                </Link>
            </div>

            {loading ? (
                <div className="text-center font-mono text-muted-foreground animate-pulse">LOADING DATA STREAMS...</div>
            ) : articles.length === 0 ? (
                <div className="text-center border border-dashed border-neutral-800 p-12">
                    <p className="font-mono text-muted-foreground">NO RECORDS FOUND.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {articles.map((article) => (
                        <Card key={article.id} className="border-neutral-800 bg-neutral-900/30 rounded-none flex flex-row items-center justify-between p-4">
                            <div className="space-y-1">
                                <h3 className="font-mono font-bold uppercase">{article.title}</h3>
                                <p className="text-xs text-muted-foreground font-mono">
                                    {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : "DRAFT"} • {article.slug}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="sm" className="rounded-none hover:bg-neutral-800">
                                    <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="rounded-none hover:bg-destructive/20 hover:text-destructive">
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}

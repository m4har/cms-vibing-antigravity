"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { authClient } from "@/lib/auth-client"
import { motion } from "framer-motion"
import Link from "next/link"
import { useEffect, useState } from "react"

// Define a type for the article
type Article = {
    id: string;
    title: string;
    excerpt: string | null;
    slug: string;
    publishedAt: Date | null;
};

export default function ArticlesPage() {
    const [articles, setArticles] = useState<Article[]>([])
    const [loading, setLoading] = useState(true)
    const { data: session } = authClient.useSession()

    useEffect(() => {
        // In a real app, fetch from API
        // For now, we'll use dummy data or fetch if we implement the API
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
        <div className="container mx-auto px-4 py-16">
            <div className="flex justify-between items-center mb-12">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold font-mono uppercase tracking-tighter">Data Archives</h1>
                    <p className="text-muted-foreground font-mono text-sm tracking-widest uppercase">ACCESSIBLE RECORDS</p>
                </div>
                {session && (
                    <Link href="/cms/new">
                        <Button variant="outline" className="font-mono uppercase tracking-wider rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            + New Entry
                        </Button>
                    </Link>
                )}
            </div>

            {loading ? (
                <div className="text-center font-mono text-muted-foreground animate-pulse">LOADING DATA STREAMS...</div>
            ) : articles.length === 0 ? (
                <div className="text-center border border-dashed border-neutral-800 p-12">
                    <p className="font-mono text-muted-foreground">NO RECORDS FOUND IN ARCHIVE.</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article, i) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <Card className="h-full border-neutral-800 bg-neutral-900/30 hover:bg-neutral-900/50 transition-colors rounded-none flex flex-col">
                                <CardHeader>
                                    <CardTitle className="font-mono uppercase text-lg leading-tight">{article.title}</CardTitle>
                                    <CardDescription className="font-mono text-xs">
                                        {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : "DRAFT"}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <p className="text-muted-foreground text-sm line-clamp-3">
                                        {article.excerpt || "No summary available."}
                                    </p>
                                </CardContent>
                                <CardFooter>
                                    <Link href={`/articles/${article.slug}`} className="w-full">
                                        <Button variant="ghost" className="w-full justify-between font-mono text-xs uppercase tracking-wider hover:bg-neutral-800 rounded-none group">
                                            Read File
                                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    )
}

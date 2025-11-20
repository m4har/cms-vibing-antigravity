import { Button } from "@/components/ui/button";
import { article } from "@/db/schema";
import { db } from "@/lib/db";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const result = await db.select().from(article).where(eq(article.slug, slug));
    const data = result[0];

    if (!data) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <div className="mb-8">
                <Link href="/articles">
                    <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary font-mono text-xs uppercase tracking-wider">
                        ← Back to Archives
                    </Button>
                </Link>
            </div>

            <article className="prose prose-invert prose-neutral max-w-none">
                <div className="border-b border-neutral-800 pb-8 mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold font-mono uppercase tracking-tighter mb-4 text-foreground">
                        {data.title}
                    </h1>
                    <div className="flex items-center space-x-4 text-sm font-mono text-muted-foreground">
                        <span>ID: {data.id.slice(0, 8)}</span>
                        <span>|</span>
                        <span>{data.publishedAt ? new Date(data.publishedAt).toLocaleDateString() : "DRAFT"}</span>
                    </div>
                </div>

                <div 
                    className="font-light leading-relaxed text-lg text-neutral-300"
                    dangerouslySetInnerHTML={{ __html: data.content }}
                />
            </article>
        </div>
    )
}

import { article } from "@/db/schema";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: Request) {
    try {
        const session = await auth.api.getSession({
            headers: await headers()
        });

        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { title, slug, excerpt, content } = body;

        await db.insert(article).values({
            id: uuidv4(),
            title,
            slug,
            excerpt,
            content,
            authorId: session.user.id,
            createdAt: new Date(),
            updatedAt: new Date(),
            publishedAt: new Date(), // Auto publish for now
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to create article" }, { status: 500 });
    }
}

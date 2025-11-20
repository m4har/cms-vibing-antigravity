import { user } from "@/db/schema";
import { db } from "@/lib/db";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const users = await db.select({
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        }).from(user).orderBy(desc(user.createdAt));
        
        return NextResponse.json(users);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
    }
}

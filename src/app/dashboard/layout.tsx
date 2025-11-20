import { auth } from "@/lib/auth";
import {
    FileText,
    LayoutDashboard,
    PlusCircle,
    Users
} from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        redirect("/login");
    }

    return (
        <div className="flex min-h-[calc(100vh-4rem)]">
            <aside className="w-64 border-r border-neutral-800 bg-neutral-900/30 hidden md:block">
                <div className="p-6 space-y-8">
                    <div>
                        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                            Overview
                        </h2>
                        <nav className="space-y-2">
                            <Link 
                                href="/dashboard" 
                                className="flex items-center gap-3 px-3 py-2 text-sm font-mono text-neutral-400 hover:text-primary hover:bg-neutral-800/50 transition-colors"
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                DASHBOARD
                            </Link>
                        </nav>
                    </div>

                    <div>
                        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                            Content Management
                        </h2>
                        <nav className="space-y-2">
                            <Link 
                                href="/dashboard/content" 
                                className="flex items-center gap-3 px-3 py-2 text-sm font-mono text-neutral-400 hover:text-primary hover:bg-neutral-800/50 transition-colors"
                            >
                                <FileText className="w-4 h-4" />
                                ARTICLES
                            </Link>
                            <Link 
                                href="/dashboard/content/new" 
                                className="flex items-center gap-3 px-3 py-2 text-sm font-mono text-neutral-400 hover:text-primary hover:bg-neutral-800/50 transition-colors"
                            >
                                <PlusCircle className="w-4 h-4" />
                                NEW ENTRY
                            </Link>
                        </nav>
                    </div>

                    <div>
                        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                            System
                        </h2>
                        <nav className="space-y-2">
                            <Link 
                                href="/dashboard/users" 
                                className="flex items-center gap-3 px-3 py-2 text-sm font-mono text-neutral-400 hover:text-primary hover:bg-neutral-800/50 transition-colors"
                            >
                                <Users className="w-4 h-4" />
                                USERS
                            </Link>
                        </nav>
                    </div>
                </div>
            </aside>
            <main className="flex-1 bg-background">
                {children}
            </main>
        </div>
    );
}

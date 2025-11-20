"use client"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navbar() {
    const pathname = usePathname()
    const { data: session } = authClient.useSession()

    const routes = [
        { href: "/", label: "HOME" },
        { href: "/articles", label: "ARTICLES" },
        { href: "/faq", label: "FAQ" },
        { href: "/about", label: "ABOUT" },
    ]

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center px-4">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <span className="font-mono text-lg font-bold tracking-widest text-foreground">
                            PRIME<span className="text-muted-foreground">PLANETARIUM</span>
                        </span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={cn(
                                    "transition-colors hover:text-primary font-mono tracking-wider text-xs",
                                    pathname === route.href ? "text-foreground" : "text-muted-foreground"
                                )}
                            >
                                {route.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                    </div>
                    <nav className="flex items-center space-x-4">
                        {session ? (
                            <>
                                <Link href="/dashboard">
                                    <Button variant="ghost" size="sm" className="font-mono text-xs tracking-wider uppercase text-muted-foreground hover:text-foreground">
                                        Dashboard
                                    </Button>
                                </Link>
                                <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => authClient.signOut()}
                                    className="font-mono text-xs tracking-wider uppercase"
                                >
                                    Sign Out
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="ghost" size="sm" className="font-mono text-xs tracking-wider uppercase text-muted-foreground hover:text-foreground">
                                        Login
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button size="sm" className="font-mono text-xs tracking-wider uppercase bg-foreground text-background hover:bg-foreground/90">
                                        Register
                                    </Button>
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    )
}

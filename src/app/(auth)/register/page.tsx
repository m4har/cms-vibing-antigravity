"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function RegisterPage() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleRegister = async () => {
        setLoading(true)
        await authClient.signUp.email({ 
            email, 
            password,
            name
        }, {
            onSuccess: () => {
                router.push("/")
            },
            onError: (ctx) => {
                alert(ctx.error.message)
                setLoading(false)
            }
        })
    }

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
            <Card className="w-[350px] border-neutral-800 bg-neutral-900/50 backdrop-blur-sm rounded-none">
                <CardHeader>
                    <CardTitle className="font-mono uppercase tracking-widest">Initialize User</CardTitle>
                    <CardDescription>Create a new access profile.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid w-full items-center gap-4">
                        <div className="flex flex-col space-y-1.5">
                            <Label htmlFor="name">Name</Label>
                            <Input 
                                id="name" 
                                placeholder="OPERATOR NAME" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="rounded-none border-neutral-700 bg-neutral-950 focus-visible:ring-0 focus-visible:border-primary"
                            />
                        </div>
                        <div className="flex flex-col space-y-1.5">
                            <Label htmlFor="email">Email</Label>
                            <Input 
                                id="email" 
                                placeholder="user@system.local" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="rounded-none border-neutral-700 bg-neutral-950 focus-visible:ring-0 focus-visible:border-primary"
                            />
                        </div>
                        <div className="flex flex-col space-y-1.5">
                            <Label htmlFor="password">Password</Label>
                            <Input 
                                id="password" 
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="rounded-none border-neutral-700 bg-neutral-950 focus-visible:ring-0 focus-visible:border-primary"
                            />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button 
                        className="w-full rounded-none font-mono uppercase tracking-widest bg-foreground text-background hover:bg-foreground/90" 
                        onClick={handleRegister}
                        disabled={loading}
                    >
                        {loading ? "Initializing..." : "Initialize"}
                    </Button>
                    <div className="text-xs text-center text-muted-foreground font-mono">
                        ALREADY INITIALIZED? <Link href="/login" className="underline hover:text-foreground">ACCESS HERE</Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
}

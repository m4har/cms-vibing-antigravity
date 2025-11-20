"use client"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"

type User = {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
};

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch('/api/users')
                if (res.ok) {
                    const data = await res.json()
                    setUsers(data)
                }
            } catch (error) {
                console.error("Failed to fetch users", error)
            } finally {
                setLoading(false)
            }
        }
        fetchUsers()
    }, [])

    return (
        <div className="p-8 space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold font-mono uppercase tracking-tighter">User Management</h1>
                <p className="text-muted-foreground font-mono text-sm tracking-widest uppercase">SYSTEM OPERATORS</p>
            </div>

            {loading ? (
                <div className="text-center font-mono text-muted-foreground animate-pulse">LOADING USER DATA...</div>
            ) : users.length === 0 ? (
                <div className="text-center border border-dashed border-neutral-800 p-12">
                    <p className="font-mono text-muted-foreground">NO USERS FOUND.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {users.map((user) => (
                        <Card key={user.id} className="border-neutral-800 bg-neutral-900/30 rounded-none">
                            <CardContent className="p-6">
                                <div className="flex items-center gap-4">
                                    <Avatar className="h-12 w-12 rounded-none border border-neutral-700">
                                        <AvatarFallback className="rounded-none bg-neutral-800 font-mono">
                                            {user.name.substring(0, 2).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 space-y-1">
                                        <h3 className="font-mono font-bold uppercase text-sm">{user.name}</h3>
                                        <p className="text-xs text-muted-foreground font-mono">{user.email}</p>
                                    </div>
                                    <div className="text-right space-y-1">
                                        <Badge variant="outline" className="rounded-none font-mono text-xs">
                                            ACTIVE
                                        </Badge>
                                        <p className="text-xs text-muted-foreground font-mono">
                                            Joined {new Date(user.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}

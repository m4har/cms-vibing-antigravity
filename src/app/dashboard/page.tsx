import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, FileText, Users, Zap } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="p-8 space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold font-mono uppercase tracking-tighter">System Overview</h1>
                <p className="text-muted-foreground font-mono text-sm tracking-widest uppercase">METRICS & STATUS</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-neutral-800 bg-neutral-900/30 rounded-none">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium font-mono uppercase tracking-wider">Total Articles</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-mono">12</div>
                        <p className="text-xs text-muted-foreground font-mono mt-1">+2 from last week</p>
                    </CardContent>
                </Card>
                <Card className="border-neutral-800 bg-neutral-900/30 rounded-none">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium font-mono uppercase tracking-wider">Active Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-mono">3</div>
                        <p className="text-xs text-muted-foreground font-mono mt-1">+1 new registration</p>
                    </CardContent>
                </Card>
                <Card className="border-neutral-800 bg-neutral-900/30 rounded-none">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium font-mono uppercase tracking-wider">System Load</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-mono">12%</div>
                        <p className="text-xs text-muted-foreground font-mono mt-1">Optimal performance</p>
                    </CardContent>
                </Card>
                <Card className="border-neutral-800 bg-neutral-900/30 rounded-none">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium font-mono uppercase tracking-wider">Uptime</CardTitle>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-mono">99.9%</div>
                        <p className="text-xs text-muted-foreground font-mono mt-1">System stable</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

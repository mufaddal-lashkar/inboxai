
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Mail, MessageSquare, Clock, DollarSign, AlertCircle, Info, Zap, X } from "lucide-react";
import { UserButton } from "@clerk/clerk-react";

const emailTrendData = [
    { name: "Mon", emails: 5 },
    { name: "Tue", emails: 8 },
    { name: "Wed", emails: 4 },
    { name: "Thu", emails: 12 },
    { name: "Fri", emails: 7 },
    { name: "Sat", emails: 3 },
    { name: "Sun", emails: 4 },
];

const categoryData = [
    { name: "Information", value: 18, color: "#3b82f6" },
    { name: "CTA", value: 12, color: "#22c55e" },
    { name: "Urgent", value: 8, color: "#ef4444" },
];

const stats = [
    {
        k: "total_emails",
        label: "Total Emails",
        value: "148",
        change: "+15%",
        icon: Mail,
        color: "text-blue-500",
    },
    {
        k: "auto_replies",
        label: "Automated Replies",
        value: "86",
        change: "58.1%",
        icon: MessageSquare,
        color: "text-green-500",
    },
    {
        k: "time_saved",
        label: "Time Saved",
        value: "4.5h",
        change: "3m/mail",
        icon: Clock,
        color: "text-purple-500",
    },
    {
        k: "cost_saved",
        label: "Cost Savings",
        value: "$135",
        change: "$30/hr",
        icon: DollarSign,
        color: "text-yellow-500",
    },
];

export default function Dashboard() {
    const [showDemoAlert, setShowDemoAlert] = useState(true);

    return (
        <div className="min-h-screen bg-background p-6 space-y-8 font-mono text-sm selection:bg-primary/20">
            {/* Demo Alert Bar */}
            {showDemoAlert && (
                <div className="fixed top-0 left-0 right-0 z-50 bg-blue-900/40 border-b border-blue-800 text-blue-200 px-4 py-2 flex justify-between items-center backdrop-blur-sm">
                    <div className="container mx-auto flex items-center justify-center">
                        <Info className="h-4 w-4 mr-2" />
                        <span className="text-muted-foreground mr-1">DEMO SCOPE:</span>
                        <span className="text-blue-100">mufaddal.lashkar@gmail.com</span>
                    </div>
                    <button
                        onClick={() => setShowDemoAlert(false)}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            )}

            {/* Header */}
            <header className={`flex justify-between items-end mb-8 ${showDemoAlert ? 'mt-12' : ''} transition-all duration-300`}>
                <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-yellow-200 bg-clip-text text-transparent flex items-center gap-2">
                        InboxAi Dashboard
                    </h1>
                    <p className="text-muted-foreground mt-1 text-xs">
                        System Status: <span className="text-green-500">ACTIVE</span>
                    </p>
                </div>
                <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs text-muted-foreground">
                            Auto-Pilot: <span className="text-foreground">ON</span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            Sync: <span className="text-foreground">2m ago</span>
                        </p>
                    </div>
                    <div className="border border-border/50 rounded-full p-0.5">
                        <UserButton afterSignOutUrl="/" />
                    </div>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <Card key={index} className="bg-card/30 border-border hover:border-primary/30 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                {stat.label}
                            </CardTitle>
                            <stat.icon className={`h-4 w-4 text-muted-foreground/50`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-foreground">
                                {stat.value}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                {stat.change}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Email Trends */}
                <Card className="bg-card/30 border-border">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-foreground">
                            Email Traffic
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={emailTrendData}>
                                    <XAxis
                                        dataKey="name"
                                        stroke="#525252"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        fontFamily="monospace"
                                    />
                                    <YAxis
                                        stroke="#525252"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        width={30}
                                        fontFamily="monospace"
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', fontFamily: 'monospace' }}
                                        itemStyle={{ color: '#e2e8f0' }}
                                        cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }}
                                    />
                                    <Line
                                        type="step"
                                        dataKey="emails"
                                        stroke="hsl(var(--primary))"
                                        strokeWidth={2}
                                        dot={{ r: 4, fill: "#0f172a", strokeWidth: 2 }}
                                        activeDot={{ r: 6, fill: "hsl(var(--primary))" }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Category Breakdown */}
                <Card className="bg-card/30 border-border">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-foreground">
                            Classification
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={70}
                                        outerRadius={100}
                                        paddingAngle={4}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', fontFamily: 'monospace' }}
                                        itemStyle={{ color: '#e2e8f0' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex justify-center flex-wrap gap-6 mt-4">
                            {categoryData.map((item, index) => (
                                <div key={index} className="flex items-center gap-2 text-xs">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-muted-foreground">{item.name}</span>
                                    <span className="font-bold text-foreground">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity / Detailed Breakdown Area */}
            <Card className="bg-card/30 border-border">
                <CardHeader>
                    <CardTitle className="text-sm font-medium text-foreground">
                        Priority Index
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded border border-border/30 bg-background/30 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Info className="h-4 w-4 text-blue-500" />
                                <span className="text-muted-foreground">Info</span>
                            </div>
                            <span className="text-xl font-bold text-foreground">58</span>
                        </div>
                        <div className="p-4 rounded border border-border/30 bg-background/30 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Zap className="h-4 w-4 text-green-500" />
                                <span className="text-muted-foreground">Action</span>
                            </div>
                            <span className="text-xl font-bold text-foreground">37</span>
                        </div>
                        <div className="p-4 rounded border border-border/30 bg-background/30 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <AlertCircle className="h-4 w-4 text-red-500" />
                                <span className="text-muted-foreground">Urgent</span>
                            </div>
                            <span className="text-xl font-bold text-foreground">12</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

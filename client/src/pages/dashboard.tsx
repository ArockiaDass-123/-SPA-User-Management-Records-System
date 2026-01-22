import { Layout } from "@/components/layout";
import { useUser } from "@/hooks/use-auth";
import { useRecords } from "@/hooks/use-records";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Loader2, Zap, Clock, Activity, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { user } = useUser();
  const [delayMs, setDelayMs] = useState([0]);
  const { data: records, isLoading, isFetching } = useRecords(delayMs[0]);

  const stats = [
    { title: "Total Records", value: records?.length || 0, icon: BarChart3, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Active Status", value: records?.filter(r => r.status === "Active").length || 0, icon: Zap, color: "text-green-500", bg: "bg-green-500/10" },
    { title: "Avg Value", value: records ? Math.round(records.reduce((acc, curr) => acc + curr.value, 0) / records.length) : 0, icon: Activity, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold font-display text-gradient inline-block">
              Welcome back, {user?.username}
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Here's an overview of your system metrics and records.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-card p-2 rounded-full border border-border/50 shadow-sm px-4 py-2">
            <div className={`w-2 h-2 rounded-full ${isFetching ? "bg-amber-500 animate-pulse" : "bg-green-500"}`} />
            <span className="text-sm font-medium text-muted-foreground">
              {isFetching ? "Syncing data..." : "System Online"}
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300 border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
                      <h3 className="text-3xl font-bold font-display">{isLoading ? "-" : stat.value}</h3>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Content Card */}
        <Card className="border-border/50 shadow-sm overflow-hidden">
          <CardHeader className="border-b border-border/50 bg-muted/10 p-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
              <div>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  System Records
                </CardTitle>
                <CardDescription>
                  Live data feed with simulated backend latency control.
                </CardDescription>
              </div>

              {/* Delay Control */}
              <div className="flex flex-col gap-3 min-w-[280px] bg-background p-4 rounded-xl border border-border/50 shadow-inner">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    API Latency
                  </label>
                  <Badge variant="secondary" className="font-mono">
                    {delayMs[0]}ms
                  </Badge>
                </div>
                <Slider
                  defaultValue={[0]}
                  max={5000}
                  step={500}
                  onValueChange={setDelayMs}
                  className="py-2"
                />
                <p className="text-xs text-muted-foreground">
                  Adjust to test async loading states ({delayMs[0] === 0 ? "Instant" : `${delayMs[0] / 1000}s delay`})
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {isLoading ? (
              <div className="h-64 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p>Fetching records from server...</p>
              </div>
            ) : (
              <div className="relative">
                {isFetching && (
                  <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px] z-10 flex items-center justify-center">
                    <div className="bg-background shadow-lg border rounded-full px-4 py-2 flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-primary" />
                      <span className="text-sm font-medium">Updating...</span>
                    </div>
                  </div>
                )}
                <Table>
                  <TableHeader className="bg-muted/30">
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {records?.map((record) => (
                      <TableRow key={record.id} className="hover:bg-muted/20 transition-colors">
                        <TableCell className="font-mono text-muted-foreground">#{record.id}</TableCell>
                        <TableCell className="font-medium">{record.title}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={record.status === "Active" ? "default" : "secondary"}
                            className={record.status === "Active" ? "bg-green-500 hover:bg-green-600" : ""}
                          >
                            {record.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono">{record.value.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                    {!records?.length && (
                      <TableRow>
                        <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                          No records found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

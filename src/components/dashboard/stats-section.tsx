"use client";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { DollarSign, Droplets, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useApi } from "@/hooks/use-api";

interface Stats { totalUsers: number; totalRequests: number; totalFunding: number }
interface Point { label: string; count: number }

export function StatsSection() {
  const { data, loading } = useApi<Stats>("/stats");
  const [period, setPeriod] = useState("daily");
  const chart = useApi<Point[]>(`/stats/requests-chart?period=${period}`);

  const cards = [
    { icon: Users, title: "Total donors", value: data?.totalUsers },
    { icon: DollarSign, title: "Total funding", value: data ? `$${data.totalFunding.toLocaleString()}` : undefined },
    { icon: Droplets, title: "Blood donation requests", value: data?.totalRequests },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map(({ icon: Icon, title, value }) => (
          <Card key={title}><CardContent className="flex items-center gap-4 p-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-6" /></span>
            <div>
              {loading ? <Skeleton className="h-8 w-16" /> : <p className="font-display text-3xl font-bold">{value ?? 0}</p>}
              <p className="text-sm text-muted-foreground">{title}</p>
            </div>
          </CardContent></Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
          <CardTitle>Donation requests created</CardTitle>
          <Tabs value={period} onValueChange={setPeriod}>
            <TabsList>
              <TabsTrigger value="daily">Daily</TabsTrigger>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          {chart.loading ? <Skeleton className="h-64" /> : !chart.data?.length ? (
            <p className="py-16 text-center text-sm text-muted-foreground">No requests in this period yet.</p>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chart.data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#dde1e8" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: "#eef0f4" }} />
                  <Bar dataKey="count" name="Requests" fill="#a8102b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

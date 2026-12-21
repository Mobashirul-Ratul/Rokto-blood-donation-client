"use client";
import { useState } from "react";
import { toast } from "sonner";
import { MoreVertical, ShieldCheck, ShieldOff, UserCheck, UserCog } from "lucide-react";
import { PageTitle } from "@/components/page-title";
import { RequireAuth } from "@/components/require-auth";
import { StatusBadge } from "@/components/status-badge";
import { Pagination } from "@/components/pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useApi } from "@/hooks/use-api";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import type { Paged, User } from "@/lib/types";

function Content() {
  const { user: me } = useAuth();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const { data, loading, error, reload } = useApi<Paged<User>>(`/users?page=${page}&limit=10${status !== "all" ? `&status=${status}` : ""}`);

  const update = async (id: string, kind: "status" | "role", value: string, msg: string) => {
    try {
      await api(`/users/${id}/${kind}`, { method: "PATCH", body: { [kind]: value } });
      toast.success(msg);
      reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  };

  return (
    <>
      <PageTitle title="All users" description="Block accounts that misuse the platform, or promote trusted users." />
      <div className="mb-4 w-full max-w-48">
        <Select value={status} onValueChange={(v) => { setStatus(v); setPage(1); }}>
          <SelectTrigger aria-label="Filter by status"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All users</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="blocked">Blocked</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Card className="overflow-hidden">
        {loading && <div className="space-y-3 p-5">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-10" />)}</div>}
        {error && <p className="p-6 text-sm text-destructive">{error}</p>}
        {data && (
          <>
            <Table>
              <TableHeader><TableRow>
                <TableHead>Avatar</TableHead><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {data.data.length === 0 && <TableRow><TableCell colSpan={6} className="py-10 text-center text-muted-foreground">No users match this filter.</TableCell></TableRow>}
                {data.data.map((u) => {
                  const self = u._id === me?._id;
                  return (
                    <TableRow key={u._id}>
                      <TableCell><Avatar><AvatarImage src={u.avatar} alt="" /><AvatarFallback>{u.name.charAt(0).toUpperCase()}</AvatarFallback></Avatar></TableCell>
                      <TableCell className="font-medium">{u.name}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell><Badge variant="outline" className="capitalize">{u.role}</Badge></TableCell>
                      <TableCell><StatusBadge status={u.status} /></TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" disabled={self} aria-label={`Actions for ${u.name}`}><MoreVertical /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {u.status === "active"
                              ? <DropdownMenuItem onSelect={() => update(u._id, "status", "blocked", `${u.name} blocked`)}><ShieldOff /> Block</DropdownMenuItem>
                              : <DropdownMenuItem onSelect={() => update(u._id, "status", "active", `${u.name} unblocked`)}><ShieldCheck /> Unblock</DropdownMenuItem>}
                            {u.role === "donor" && <DropdownMenuItem onSelect={() => update(u._id, "role", "volunteer", `${u.name} is now a volunteer`)}><UserCheck /> Make volunteer</DropdownMenuItem>}
                            {u.role !== "admin" && <DropdownMenuItem onSelect={() => update(u._id, "role", "admin", `${u.name} is now an admin`)}><UserCog /> Make admin</DropdownMenuItem>}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <Pagination page={data.page} pages={data.pages} total={data.total} onPage={setPage} />
          </>
        )}
      </Card>
    </>
  );
}

export default function AllUsersPage() {
  return <RequireAuth roles={["admin"]}><Content /></RequireAuth>;
}

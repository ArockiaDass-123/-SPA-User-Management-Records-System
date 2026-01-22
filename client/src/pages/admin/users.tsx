import { Layout } from "@/components/layout";
import { useAdminUsers } from "@/hooks/use-users";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Shield, ShieldAlert, Users, Loader2 } from "lucide-react";

export default function UsersPage() {
  const { data: users, isLoading, error } = useAdminUsers();

  if (error) {
    return (
      <Layout>
        <div className="h-[50vh] flex flex-col items-center justify-center gap-4 text-center">
          <div className="bg-destructive/10 p-4 rounded-full">
            <ShieldAlert className="w-12 h-12 text-destructive" />
          </div>
          <h2 className="text-2xl font-bold font-display">Access Denied</h2>
          <p className="text-muted-foreground max-w-md">
            {error.message || "You do not have permission to view this page."}
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-display flex items-center gap-3">
            <Users className="w-8 h-8 text-primary" />
            User Management
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage system access and view registered users.
          </p>
        </div>

        <Card className="border-border/50 shadow-md">
          <CardHeader className="bg-muted/10 border-b border-border/50">
            <CardTitle>Registered Users</CardTitle>
            <CardDescription>Full list of accounts with access to the platform</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-8 flex justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">Avatar</TableHead>
                    <TableHead>Username</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="text-right">ID</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users?.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <Avatar className="h-9 w-9 border border-border">
                          <AvatarFallback className={user.role === 'Admin' ? 'bg-primary/20 text-primary' : ''}>
                            {user.username.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell className="font-medium">{user.username}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={user.role === "Admin" ? "default" : "outline"}
                          className={`gap-1 ${user.role === "Admin" ? "bg-primary" : ""}`}
                        >
                          {user.role === "Admin" && <Shield className="w-3 h-3" />}
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono text-muted-foreground text-xs">
                        {user.id}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Users, UserCheck, Clock, Shield, BookOpen, LogOut, UserX } from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { supabase } from "@/integrations/supabase/client";

interface Member {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  status: "pending" | "approved" | "rejected";
}

interface BookCategory {
  id: string;
  category_name: string;
  book_count: number;
}

const Admin = () => {
  const { toast } = useToast();
  const { isAdmin, loading, logout } = useAdminAuth();
  const [members, setMembers] = useState<Member[]>([]);
  const [bookCategories, setBookCategories] = useState<BookCategory[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [bookIssueRequests, setBookIssueRequests] = useState([]);

  useEffect(() => {
    if (isAdmin) {
      fetchMembers();
      fetchBookCategories();
    }
  }, [isAdmin]);

  const fetchMembers = async () => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setMembers((data || []) as Member[]);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load members",
        variant: "destructive",
      });
    } finally {
      setLoadingData(false);
    }
  };

  const fetchBookCategories = async () => {
    try {
      const { data, error } = await supabase
        .from("book_categories")
        .select("*")
        .order("category_name");

      if (error) throw error;
      setBookCategories(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load book categories",
        variant: "destructive",
      });
    }
  };

  const handleApprove = async (id: string, name: string) => {
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ status: "approved" })
        .eq("id", id);

      if (error) throw error;

      setMembers(members.map(member => 
        member.id === id ? { ...member, status: "approved" as const } : member
      ));
      
      toast({
        title: "Member Approved",
        description: `${name} has been approved successfully.`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to approve member",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (id: string, name: string) => {
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ status: "rejected" })
        .eq("id", id);

      if (error) throw error;

      setMembers(members.map(member => 
        member.id === id ? { ...member, status: "rejected" as const } : member
      ));
      
      toast({
        title: "Member Rejected",
        description: `${name}'s application has been rejected.`,
        variant: "destructive",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to reject member",
        variant: "destructive",
      });
    }
  };

  const handleCancelMembership = async (id: string, userId: string, name: string) => {
    try {
      // Delete the profile
      const { error: profileError } = await supabase
        .from("profiles")
        .delete()
        .eq("id", id);

      if (profileError) throw profileError;

      // Delete user roles
      const { error: rolesError } = await supabase
        .from("user_roles")
        .delete()
        .eq("user_id", userId);

      if (rolesError) throw rolesError;

      setMembers(members.filter(member => member.id !== id));
      
      toast({
        title: "Membership Cancelled",
        description: `${name}'s membership has been cancelled.`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to cancel membership",
        variant: "destructive",
      });
    }
  };

  const stats = {
    total: members.length,
    pending: members.filter(m => m.status === "pending").length,
    approved: members.filter(m => m.status === "approved").length,
  };

  const totalBooks = bookCategories.reduce((sum, cat) => sum + cat.book_count, 0);

  if (loading || loadingData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-12 w-12 text-primary animate-pulse mx-auto mb-4" />
          <p className="text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="h-8 w-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">Admin Dashboard</h1>
            </div>
            <p className="text-muted-foreground">Manage member registrations and library operations</p>
          </div>
          <Button variant="outline" onClick={logout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Members</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.total}</div>
            </CardContent>
          </Card>

          <Card className="border-border hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Approvals</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-warning">{stats.pending}</div>
            </CardContent>
          </Card>

          <Card className="border-border hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved Members</CardTitle>
              <UserCheck className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">{stats.approved}</div>
            </CardContent>
          </Card>
        </div>

        {/* Book Categories Section */}
        <Card className="shadow-lg border-border mb-8">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <CardTitle className="text-2xl">Book Categories</CardTitle>
            </div>
            <CardDescription>Overview of available books by category</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="mb-4 p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Total Books in Library</span>
                <span className="text-3xl font-bold text-primary">{totalBooks}</span>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {bookCategories.map((category) => (
                <Card key={category.id} className="border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{category.category_name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">{category.book_count}</div>
                    <p className="text-xs text-muted-foreground">books available</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Book Issue Requests Section */}
        <Card className="border-border shadow-lg mb-8">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <CardTitle className="text-2xl">Book Issue Requests</CardTitle>
            </div>
            <CardDescription>
              Review and approve book issuing requests from members
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {bookIssueRequests.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No book issue requests at the moment</p>
                <p className="text-sm text-muted-foreground mt-2">Book requests will appear here once members request to issue books</p>
              </div>
            ) : (
              <div className="rounded-md border border-border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Member ID</TableHead>
                      <TableHead className="font-semibold">Member Name</TableHead>
                      <TableHead className="font-semibold">Book Title</TableHead>
                      <TableHead className="font-semibold">Request Date</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookIssueRequests.map((request) => (
                      <TableRow key={request.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{request.memberId}</TableCell>
                        <TableCell>{request.memberName}</TableCell>
                        <TableCell>{request.bookTitle}</TableCell>
                        <TableCell className="text-muted-foreground">{request.requestDate}</TableCell>
                        <TableCell>
                          <Badge variant={request.status === "pending" ? "secondary" : "default"}>
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="sm"
                              onClick={() => {
                                toast({
                                  title: "Request Approved",
                                  description: `Book issue approved for ${request.memberName}`,
                                });
                              }}
                              className="bg-success hover:bg-success/90"
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => {
                                toast({
                                  title: "Request Rejected",
                                  description: `Book issue rejected for ${request.memberName}`,
                                  variant: "destructive",
                                });
                              }}
                            >
                              Reject
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Registered Users Section */}
        <Card className="shadow-lg border-border mb-8">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" />
              <CardTitle className="text-2xl">Registered Users Overview</CardTitle>
            </div>
            <CardDescription>Statistical breakdown of all registered members</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-medium">Total Registered</span>
                </div>
                <div className="text-3xl font-bold text-foreground">{stats.total}</div>
              </div>
              <div className="p-4 bg-warning/10 rounded-lg border border-warning/20">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="h-5 w-5 text-warning" />
                  <span className="font-medium">Awaiting Approval</span>
                </div>
                <div className="text-3xl font-bold text-warning">{stats.pending}</div>
              </div>
              <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                <div className="flex items-center gap-3 mb-2">
                  <UserCheck className="h-5 w-5 text-success" />
                  <span className="font-medium">Active Members</span>
                </div>
                <div className="text-3xl font-bold text-success">{stats.approved}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Members Table */}
        <Card className="shadow-lg border-border">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-2xl">Member Management</CardTitle>
            <CardDescription>Review and manage member registrations</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="rounded-md border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Name</TableHead>
                    <TableHead className="font-semibold">Email</TableHead>
                    <TableHead className="font-semibold">Phone</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {members.map((member) => (
                    <TableRow 
                      key={member.id}
                      className={
                        member.status === "approved" 
                          ? "bg-success/5" 
                          : member.status === "rejected" 
                          ? "bg-destructive/5" 
                          : ""
                      }
                    >
                      <TableCell className="font-medium">
                        {member.first_name} {member.last_name}
                      </TableCell>
                      <TableCell>{member.email}</TableCell>
                      <TableCell>{member.phone}</TableCell>
                      <TableCell>
                        {member.status === "pending" && (
                          <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20">
                            Pending
                          </Badge>
                        )}
                        {member.status === "approved" && (
                          <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                            Approved
                          </Badge>
                        )}
                        {member.status === "rejected" && (
                          <Badge variant="destructive">
                            Rejected
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          {member.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => handleApprove(member.id, `${member.first_name} ${member.last_name}`)}
                                className="bg-success hover:bg-success/90"
                              >
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleReject(member.id, `${member.first_name} ${member.last_name}`)}
                              >
                                Reject
                              </Button>
                            </>
                          )}
                          {member.status === "approved" && (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleCancelMembership(member.id, member.user_id, `${member.first_name} ${member.last_name}`)}
                              className="gap-1"
                            >
                              <UserX className="h-4 w-4" />
                              Cancel Membership
                            </Button>
                          )}
                          {member.status === "rejected" && (
                            <span className="text-sm text-muted-foreground">
                              No actions available
                            </span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Admin;

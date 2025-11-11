import { useState } from "react";
import { BookOpen, Calendar, User } from "lucide-react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const IssueBook = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    memberId: "",
    bookTitle: "",
    issueDate: "",
    expectedReturnDate: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Request Submitted",
        description: "Your book issue request has been submitted for admin approval.",
      });
      setLoading(false);
      setFormData({
        memberId: "",
        bookTitle: "",
        issueDate: "",
        expectedReturnDate: "",
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Issue Book Request</h1>
            <p className="text-muted-foreground">Submit a request to issue a book from the library</p>
          </div>

          <Card className="border-border shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                Book Issue Form
              </CardTitle>
              <CardDescription>
                Fill in the details below. Your request will be reviewed by an admin.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="memberId" className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    Member ID
                  </Label>
                  <Input
                    id="memberId"
                    type="text"
                    placeholder="Enter your member ID"
                    value={formData.memberId}
                    onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bookTitle">Book Title</Label>
                  <Select
                    value={formData.bookTitle}
                    onValueChange={(value) => setFormData({ ...formData, bookTitle: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a book" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Introduction to Database Systems">Introduction to Database Systems</SelectItem>
                      <SelectItem value="Clean Code">Clean Code</SelectItem>
                      <SelectItem value="Design Patterns">Design Patterns</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="issueDate" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    Issue Date
                  </Label>
                  <Input
                    id="issueDate"
                    type="date"
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expectedReturnDate" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    Expected Return Date
                  </Label>
                  <Input
                    id="expectedReturnDate"
                    type="date"
                    value={formData.expectedReturnDate}
                    onChange={(e) => setFormData({ ...formData, expectedReturnDate: e.target.value })}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Maximum loan duration: 14 days
                  </p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                  <h3 className="font-semibold text-sm text-foreground">Important Reminders</h3>
                  <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Maximum of 3 books can be issued at one time</li>
                    <li>Loan duration: 14 days</li>
                    <li>Fine: ₹10.00 per day after due date</li>
                  </ul>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Submitting..." : "Submit Request"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default IssueBook;

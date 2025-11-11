import { useState } from "react";
import { Search, BookOpen } from "lucide-react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { booksData } from "@/data/books";

const Books = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBooks = booksData.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Book Catalog</h1>
            <p className="text-muted-foreground">Search and browse available books in our library</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-primary" />
                Search Books
              </CardTitle>
              <CardDescription>
                Search by title, author, or genre
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Enter book title, author, or genre..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button variant="outline">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {filteredBooks.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <p className="text-muted-foreground">No books found matching your search.</p>
                </CardContent>
              </Card>
            ) : (
              filteredBooks.map((book) => (
                <Card key={book.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-4 flex-1">
                        <div className="bg-primary/10 p-4 rounded-lg">
                          <BookOpen className="h-8 w-8 text-primary" />
                        </div>
                        <div className="space-y-2 flex-1">
                          <h3 className="text-xl font-semibold text-foreground">{book.title}</h3>
                          {book.author && (
                            <p className="text-sm text-muted-foreground">by {book.author}</p>
                          )}
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{book.genre}</Badge>
                            <Badge 
                              variant={book.available > 0 ? "default" : "destructive"}
                            >
                              {book.available > 0 
                                ? `${book.available} Available` 
                                : "Out of Stock"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Total copies: {book.total}
                          </p>
                        </div>
                      </div>
                      <Button 
                        disabled={book.available === 0}
                        onClick={() => window.location.href = "/issue-book"}
                      >
                        Request to Issue
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Books;

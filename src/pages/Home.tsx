import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, DollarSign, AlertCircle } from "lucide-react";
import { booksData } from "@/data/books";

const Home = () => {
  // Display only the first 9 books for the home page preview
  const books = booksData.slice(0, 9);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Welcome to Central Library
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your gateway to knowledge and discovery. Explore our vast collection of books and educational resources.
          </p>
        </div>

        {/* Library Rules Section */}
        <Card className="mb-12 border-primary/20 shadow-md">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-2xl flex items-center gap-2">
              <AlertCircle className="h-6 w-6 text-primary" />
              Library Rules & Regulations
            </CardTitle>
            <CardDescription>Please read and follow these important guidelines</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Maximum Books</h3>
                  <p className="text-sm text-muted-foreground">
                    Issue up to <span className="font-bold text-accent">3 books</span> at one time
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Loan Duration</h3>
                  <p className="text-sm text-muted-foreground">
                    Return books within <span className="font-bold text-accent">14 days</span>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-destructive/10 p-3 rounded-lg">
                  <DollarSign className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Late Fees</h3>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-bold text-destructive">₹10.00</span> per day after due date
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Books Section */}
        <div>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-foreground mb-2">Available Books</h2>
            <p className="text-muted-foreground">Browse our current collection</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <Card 
                key={book.id} 
                className="hover:shadow-lg transition-shadow duration-300 border-border hover:border-primary/30"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg leading-tight">{book.title}</CardTitle>
                    {book.available > 0 ? (
                      <Badge variant="default" className="bg-success text-success-foreground">
                        Available
                      </Badge>
                    ) : (
                      <Badge variant="destructive">
                        Unavailable
                      </Badge>
                    )}
                  </div>
                  <CardDescription>{book.genre}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Copies available:</span>
                    <span className="font-semibold text-foreground">
                      {book.available} / {book.total}
                    </span>
                  </div>
                  {book.available > 0 && (
                    <div className="w-full bg-secondary rounded-full h-2 mt-3">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all" 
                        style={{ width: `${(book.available / book.total) * 100}%` }}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;

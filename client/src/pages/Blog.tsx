import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar, Clock, BookOpen, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Blog as BlogType } from "@shared/schema";
import { format } from "date-fns";

export default function Blog() {
  const [selectedBlog, setSelectedBlog] = useState<BlogType | null>(null);
  
  const { data: blogs, isLoading } = useQuery<BlogType[]>({
    queryKey: ["/api/blogs"],
  });

  const publishedBlogs = blogs?.filter(b => b.published).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ) || [];

  const featuredBlog = publishedBlogs.find(b => b.featured);
  const regularBlogs = publishedBlogs.filter(b => !b.featured);

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            <BookOpen className="w-3 h-3 mr-1" />
            Blog & Resources
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Learn & <span className="text-gradient-orange-purple font-serif">Grow</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Expert insights, study tips, and guidance on SAT preparation, college admissions, and career development
          </p>
        </div>
      </section>

      {isLoading ? (
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-6 mb-12">
            <Card className="lg:col-span-2 h-96 animate-pulse">
              <CardContent className="p-8">
                <div className="h-full bg-muted rounded" />
              </CardContent>
            </Card>
          </div>
        </div>
      ) : publishedBlogs.length > 0 ? (
        <>
          {/* Featured Blog */}
          {featuredBlog && (
            <section className="max-w-7xl mx-auto px-6 mb-16">
              <Card 
                className="overflow-hidden cursor-pointer hover-elevate transition-all"
                onClick={() => setSelectedBlog(featuredBlog)}
                data-testid="featured-blog"
              >
                <div className="grid lg:grid-cols-2">
                  {featuredBlog.imageUrl && (
                    <div className="h-64 lg:h-auto overflow-hidden">
                      <img
                        src={featuredBlog.imageUrl}
                        alt={featuredBlog.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardContent className={`p-8 flex flex-col justify-center ${!featuredBlog.imageUrl ? 'lg:col-span-2' : ''}`}>
                    <Badge variant="secondary" className="w-fit mb-4">
                      Featured
                    </Badge>
                    <h2 className="text-3xl font-bold mb-4">{featuredBlog.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                      {featuredBlog.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(featuredBlog.createdAt), "MMM d, yyyy")}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {featuredBlog.readTime} min read
                      </div>
                      <Badge variant="outline">{featuredBlog.category}</Badge>
                    </div>
                    <Button variant="default" className="w-fit hover-elevate">
                      Read More <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </section>
          )}

          {/* Blog Grid */}
          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Latest <span className="text-gradient-orange-purple font-serif">Articles</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularBlogs.map((blog) => (
                <Card
                  key={blog.id}
                  className="hover-elevate cursor-pointer transition-all overflow-hidden"
                  onClick={() => setSelectedBlog(blog)}
                  data-testid={`blog-card-${blog.id}`}
                >
                  {blog.imageUrl && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={blog.imageUrl}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {blog.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {blog.readTime} min
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(blog.createdAt), "MMM d, yyyy")}
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary hover-elevate">
                        Read More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="max-w-7xl mx-auto px-6 text-center py-20">
          <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No Articles Yet</h3>
          <p className="text-muted-foreground">
            Check back soon for expert insights and guidance!
          </p>
        </div>
      )}

      {/* Blog Detail Modal */}
      <Dialog open={!!selectedBlog} onOpenChange={() => setSelectedBlog(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="dialog-blog-details">
          {selectedBlog && (
            <>
              {selectedBlog.imageUrl && (
                <div className="h-64 -mx-6 -mt-6 mb-6 overflow-hidden">
                  <img
                    src={selectedBlog.imageUrl}
                    alt={selectedBlog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <DialogHeader>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline">{selectedBlog.category}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {format(new Date(selectedBlog.createdAt), "MMMM d, yyyy")}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {selectedBlog.readTime} min read
                  </div>
                </div>
                <DialogTitle className="text-3xl">{selectedBlog.title}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {selectedBlog.excerpt}
                </p>
                <div className="prose prose-sm max-w-none">
                  <div className="text-foreground leading-relaxed whitespace-pre-line">
                    {selectedBlog.content}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

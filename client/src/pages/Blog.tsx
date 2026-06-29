import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";
import { useCms } from "@/hooks/useCms";
import { imageUrl } from "@/lib/sanity";

export default function Blog() {
  const { data } = useCms();
  const posts = data?.blogPosts ?? [];
  const featuredBlog = posts.find((b) => b.featured);
  const regularBlogs = posts.filter((b) => !b.featured);

  return (
    <div className="min-h-screen pt-32 pb-20">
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

      {posts.length > 0 ? (
        <>
          {featuredBlog && (
            <section className="max-w-7xl mx-auto px-6 mb-16">
              <Link href={`/blog/${featuredBlog.slug}`}>
                <Card className="overflow-hidden cursor-pointer hover-elevate transition-all" data-testid="featured-blog">
                  <div className="grid lg:grid-cols-2">
                    {featuredBlog.image && (
                      <div className="h-64 lg:h-auto overflow-hidden">
                        <img
                          src={imageUrl(featuredBlog.image, 900)}
                          alt={featuredBlog.image.alt || featuredBlog.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <CardContent className={`p-8 flex flex-col justify-center ${!featuredBlog.image ? "lg:col-span-2" : ""}`}>
                      <Badge variant="secondary" className="w-fit mb-4">Featured</Badge>
                      <h2 className="text-3xl font-bold mb-4">{featuredBlog.title}</h2>
                      <p className="text-muted-foreground leading-relaxed mb-6 text-lg">{featuredBlog.excerpt}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(featuredBlog.publishedAt), "MMM d, yyyy")}
                        </div>
                      </div>
                      <span className="inline-flex items-center text-primary font-medium">
                        Read More <ArrowRight className="ml-2 w-4 h-4" />
                      </span>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            </section>
          )}

          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Latest <span className="text-gradient-orange-purple font-serif">Articles</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularBlogs.map((blog) => (
                <Link key={blog._id} href={`/blog/${blog.slug}`}>
                  <Card className="hover-elevate cursor-pointer transition-all overflow-hidden h-full" data-testid={`blog-card-${blog._id}`}>
                    {blog.image && (
                      <div className="h-48 overflow-hidden">
                        <img
                          src={imageUrl(blog.image, 700)}
                          alt={blog.image.alt || blog.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(blog.publishedAt), "MMM d, yyyy")}
                      </div>
                      <h3 className="text-xl font-semibold line-clamp-2">{blog.title}</h3>
                      <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">{blog.excerpt}</p>
                      <span className="inline-flex items-center text-primary text-sm font-medium">
                        Read More <ArrowRight className="ml-1 w-4 h-4" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="max-w-7xl mx-auto px-6 text-center py-20">
          <BookOpen className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Articles Yet</h3>
          <p className="text-muted-foreground">Check back soon for expert insights and guidance!</p>
        </div>
      )}
    </div>
  );
}

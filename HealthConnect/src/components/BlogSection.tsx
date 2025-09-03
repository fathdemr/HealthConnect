import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function BlogSection() {
  const blogPosts = [
    {
      title: "5 Power-Packed Breakfast Bowls for Energy All Day",
      excerpt: "Start your morning right with these nutrient-dense breakfast bowls that combine complex carbs, healthy fats, and protein to fuel your day.",
      image: "https://images.unsplash.com/photo-1623064260108-4cd9a1880773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwYnJlYWtmYXN0JTIwYm93bCUyMHJlY2lwZXxlbnwxfHx8fDE3NTY5MTcxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Recipes",
      readTime: "5 min read",
      publishDate: "Mar 15, 2024",
      author: "Dr. Sarah Wilson"
    },
    {
      title: "Mediterranean Diet: Your Guide to Heart-Healthy Eating",
      excerpt: "Discover the science-backed benefits of the Mediterranean diet and learn how to incorporate its principles into your daily meals for better cardiovascular health.",
      image: "https://images.unsplash.com/photo-1672636401816-5baecca0d8d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGVycmFuZWFuJTIwZGlldCUyMHNhbGFkfGVufDF8fHx8MTc1NjkxNzExM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Nutrition Tips",
      readTime: "8 min read",
      publishDate: "Mar 12, 2024",
      author: "Dr. Michael Chen"
    },
    {
      title: "Post-Workout Protein Smoothies That Actually Taste Great",
      excerpt: "Maximize your recovery with these delicious protein smoothie recipes designed to help muscle repair and replenish your energy stores after exercise.",
      image: "https://images.unsplash.com/photo-1622818426027-8909055faae8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwc21vb3RoaWUlMjBudXRyaXRpb258ZW58MXx8fHwxNzU2OTE3MTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Sports Nutrition",
      readTime: "6 min read",
      publishDate: "Mar 10, 2024",
      author: "Dr. Emily Rodriguez"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Latest from Our <span className="text-emerald-600">Health Blog</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover expert nutrition tips, healthy recipes, and wellness insights 
            from our certified dietitians to support your health journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-none shadow-lg">
              <CardContent className="p-0">
                {/* Blog Image */}
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-emerald-600 text-white">
                      {post.category}
                    </Badge>
                  </div>
                </div>

                {/* Blog Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Author and Meta Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span>By {post.author}</span>
                    <span>{post.readTime}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{post.publishDate}</span>
                    <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 p-0">
                      Read More →
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Blog CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Want More Nutrition Tips?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter for weekly healthy recipes, nutrition insights, 
              and exclusive tips from our expert dietitians.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* View All Blog Posts */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50">
            View All Blog Posts
          </Button>
        </div>
      </div>
    </section>
  );
}
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function DietitiansSection() {
  const dietitians = [
    {
      name: "Dr. Sarah Wilson",
      specialization: "Sports Nutrition",
      experience: "8 years",
      rating: 4.9,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1675270690434-aa99f4871e8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkaWV0aXRpYW4lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzU2OTE2NTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Specialized in athletic performance and recovery nutrition",
      hourlyRate: "$85"
    },
    {
      name: "Dr. Michael Chen",
      specialization: "Clinical Nutrition",
      experience: "12 years",
      rating: 4.8,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1659353887222-630895f23cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwbnV0cml0aW9uaXN0JTIwZG9jdG9yfGVufDF8fHx8MTc1NjkxNjU4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Expert in diabetes management and metabolic disorders",
      hourlyRate: "$95"
    },
    {
      name: "Dr. Emily Rodriguez",
      specialization: "Pediatric Nutrition",
      experience: "6 years",
      rating: 5.0,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1601341348280-550b5e87281b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBudXRyaXRpb25pc3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTY5MTY1ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Helping families build healthy eating habits for children",
      hourlyRate: "$75"
    }
  ];

  return (
    <section id="dietitians" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Meet Our <span className="text-emerald-600">Expert Dietitians</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with certified nutrition professionals who are passionate about 
            helping you achieve your health goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dietitians.map((dietitian, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <CardContent className="p-0">
                {/* Profile Image */}
                <div className="relative">
                  <ImageWithFallback
                    src={dietitian.image}
                    alt={dietitian.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-emerald-600 text-white">
                      ⭐ {dietitian.rating}
                    </Badge>
                  </div>
                </div>

                {/* Profile Info */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {dietitian.name}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="text-emerald-600 bg-emerald-50">
                      {dietitian.specialization}
                    </Badge>
                    <span className="text-sm text-gray-500">
                      {dietitian.experience} exp.
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">
                    {dietitian.bio}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-gray-500">
                      {dietitian.reviews} reviews
                    </div>
                    <div className="font-semibold text-emerald-600">
                      {dietitian.hourlyRate}/session
                    </div>
                  </div>

                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                    Book Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50">
            View All Dietitians
          </Button>
        </div>
      </div>
    </section>
  );
}
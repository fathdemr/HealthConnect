import { Card, CardContent } from "./ui/card";

export function FeaturesSection() {
  const features = [
    {
      icon: "🔍",
      title: "Find Your Perfect Dietitian",
      description: "Browse verified professionals based on your specific health needs, dietary preferences, and location.",
      illustration: (
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <span className="text-2xl">👩‍⚕️</span>
          </div>
        </div>
      )
    },
    {
      icon: "💬",
      title: "Personalized Consultations",
      description: "Get one-on-one consultations tailored to your health goals, medical history, and lifestyle.",
      illustration: (
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <span className="text-2xl">💬</span>
          </div>
        </div>
      )
    },
    {
      icon: "📱",
      title: "Track Your Progress",
      description: "Monitor your nutrition journey with meal plans, progress tracking, and ongoing support from your dietitian.",
      illustration: (
        <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <span className="text-2xl">📊</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-emerald-600">HealthConnect</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the future of personalized nutrition with our innovative platform 
            connecting you to expert dietitians.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                {feature.illustration}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Health Journey?</h3>
            <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
              Join thousands of people who have transformed their health with personalized nutrition guidance.
            </p>
            <button className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
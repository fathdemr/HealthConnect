import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-emerald-600">
              HealthConnect
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-emerald-600 transition-colors">
              How It Works
            </a>
            <a href="#dietitians" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Find Dietitians
            </a>
            <a href="#about" className="text-gray-600 hover:text-emerald-600 transition-colors">
              About
            </a>
            <a href="#contact" className="text-gray-600 hover:text-emerald-600 transition-colors">
              Contact
            </a>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-gray-600 hover:text-emerald-600">
              Sign In
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
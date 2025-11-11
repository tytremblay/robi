import { Button } from '@/components/ui/button';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex items-center gap-8">
            <a href="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
              Robi
            </a>
            <a 
              href="/chat" 
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors hidden sm:block"
            >
              Chat
            </a>
          </div>

          {/* Sign In Button */}
          <div className="flex items-center gap-4">
            <Button variant="outline" className="hidden sm:inline-flex">
              Sign In
            </Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}


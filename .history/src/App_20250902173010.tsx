import React, { useState } from 'react';
import { 
  Code, 
  Cloud, 
  Brain, 
  Users, 
  MapPin, 
  Mail, 
  Phone, 
  ArrowRight, 
  CheckCircle, 
  Building2,
  Zap,
  Shield,
  Sparkles
} from 'lucide-react';

// ✅ Correct path: put your logo in src/assets/teamlogo.png
import Logo from '../src/assests/teamlogo.png';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-20 h-20 rounded-lg flex items-center justify-center overflow-hidden">
                {/* ✅ Use img, not <Logo /> */}
                <img src={Logo} alt="TeamStack Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TeamStack
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Services</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">About</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
            </div>
            <a 
              href="#contact" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* ✅ All other sections remain the same (no changes to your icons, they are already statically imported) */}
      {/* Hero Section, Services, Why Choose Us, About, Contact, Footer */}
      {/* ---- paste your existing sections here unchanged ---- */}

    </div>
  );
}

export default App;

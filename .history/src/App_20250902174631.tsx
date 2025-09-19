<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TeamStack - Technology Solutions</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/feather-icons"></script>
    <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/animejs/lib/anime.iife.min.js"></script>
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        body {
            font-family: 'Inter', sans-serif;
        }
        .gradient-text {
            background: linear-gradient(90deg, #2563eb 0%, #7c3aed 100%);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    </style>
</head>
<body class="bg-white">
    <nav class="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center space-x-2">
                    <div class="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden">
                        <img src="logo.png" alt="TeamStack Logo" class="w-full h-full object-contain" />
                    </div>
                    <span class="text-2xl font-bold gradient-text">
                        TeamStack
                    </span>
                </div>
                <div class="hidden md:flex space-x-8">
                    <a href="#services" class="text-gray-700 hover:text-blue-600 transition-colors font-medium">Services</a>
                    <a href="#about" class="text-gray-700 hover:text-blue-600 transition-colors font-medium">About</a>
                    <a href="#contact" class="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
                </div>
                <a href="#contact" class="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium">
                    Get Started
                </a>
            </div>
        </div>
    </nav>

    <section class="pt-24 pb-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-4xl mx-auto">
                <div class="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                    <i data-feather="map-pin" class="w-4 h-4"></i>
                    <span>Proudly Nigerian • Globally Recognized</span>
                </div>
                
                <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                    Scale Your Business with
                    <span class="gradient-text block mt-2">
                        Expert Technology
                    </span>
                </h1>
                
                <p class="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                    We help businesses and government agencies leverage cutting-edge software development, 
                    cloud infrastructure, and artificial intelligence for unprecedented growth.
                </p>
                
                <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                    <a href="#contact" class="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-semibold text-lg inline-flex items-center justify-center group">
                        Start Your Project
                        <i data-feather="arrow-right" class="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"></i>
                    </a>
                    <a href="#services" class="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300 font-semibold text-lg">
                        Our Services
                    </a>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    <div class="text-center">
                        <div class="text-3xl font-bold text-blue-600">50+</div>
                        <div class="text-gray-600">Projects Delivered</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-blue-600">15+</div>
                        <div class="text-gray-600">Expert Engineers</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-blue-600">99%</div>
                        <div class="text-gray-600">Client Satisfaction</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="services" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Our Core Expertise
                </h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                    We combine deep technical knowledge with business acumen to deliver 
                    solutions that drive real results for our clients.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="group bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                    <div class="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <i data-feather="code" class="w-8 h-8 text-white"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Software Development</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed">
                        Custom web applications, mobile apps, and enterprise software solutions 
                        built with modern frameworks and best practices.
                    </p>
                    <div class="space-y-2">
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>Full-Stack Development</span>
                        </div>
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>API Integration</span>
                        </div>
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>Quality Assurance</span>
                        </div>
                    </div>
                </div>

                <div class="group bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                    <div class="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <i data-feather="cloud" class="w-8 h-8 text-white"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Cloud Infrastructure</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed">
                        Scalable cloud architectures on AWS, Azure, and Google Cloud Platform 
                        with focus on security, performance, and cost optimization.
                    </p>
                    <div class="space-y-2">
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>Cloud Migration</span>
                        </div>
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>DevOps & CI/CD</span>
                        </div>
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>Infrastructure Monitoring</span>
                        </div>
                    </div>
                </div>

                <div class="group bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                    <div class="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <i data-feather="cpu" class="w-8 h-8 text-white"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Artificial Intelligence</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed">
                        AI-powered solutions including machine learning models, natural language 
                        processing, and intelligent automation systems.
                    </p>
                    <div class="space-y-2">
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>Machine Learning</span>
                        </div>
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>Data Analytics</span>
                        </div>
                        <div class="flex items-center text-gray-700">
                            <i data-feather="check-circle" class="w-4 h-4 text-green-500 mr-2"></i>
                            <span>Process Automation</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="py-20 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Why Choose TeamStack?
                </h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div class="text-center group">
                    <div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <i data-feather="zap" class="w-8 h-8 text-white"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">Fast Delivery</h3>
                    <p class="text-gray-600">Agile development process ensuring quick turnaround times.</p>
                </div>

                <div class="text-center group">
                    <div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <i data-feather="shield" class="w-8 h-8 text-white"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">Enterprise Security</h3>
                    <p class="text-gray-600">Bank-level security protocols and compliance standards.</p>
                </div>

                <div class="text-center group">
                    <div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <i data-feather="users" class="w-8 h-8 text-white"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">Expert Team</h3>
                    <p class="text-gray-600">Senior engineers with proven track records across industries.</p>
                </div>

                <div class="text-center group">
                    <div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <i data-feather="home" class="w-8 h-8 text-white"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">Scalable Solutions</h3>
                    <p class="text-gray-600">Built to grow with your business and handle increasing demands.</p>
                </div>
            </div>
        </div>
    </section>

    <section id="about" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        About TeamStack
                    </h2>
                    <p class="text-xl text-gray-600 mb-6 leading-relaxed">
                        Founded in Nigeria with a vision to bridge the technology gap for businesses 
                        across Africa and beyond, TeamStack brings together the continent's top software 
                        engineers, cloud architects, and AI specialists.
                    </p>
                    <p class="text-lg text-gray-600 mb-8 leading-relaxed">
                        Our team has delivered solutions for startups, Fortune 500 companies, and 
                        government agencies, helping them harness technology for sustainable growth 
                        and competitive advantage.
                    </p>
                    
                    <div class="grid grid-cols-2 gap-6">
                        <div>
                            <h4 class="text-2xl font-bold text-blue-600 mb-2">Our Mission</h4>
                            <p class="text-gray-600">
                                Empowering organizations with world-class technology solutions.
                            </p>
                        </div>
                        <div>
                            <h4 class="text-2xl font-bold text-purple-600 mb-2">Our Vision</h4>
                            <p class="text-gray-600">
                                Leading Africa's digital transformation through innovation.
                            </p>
                        </div>
                    </div>
                </div>

                <div class="relative">
                    <div class="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                        <h3 class="text-2xl font-bold mb-6">Our Values</h3>
                        <div class="space-y-4">
                            <div class="flex items-start">
                                <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-3 mt-1">
                                    <i data-feather="check-circle" class="w-4 h-4 text-blue-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-1">Excellence</h4>
                                    <p class="text-blue-100">Delivering nothing but the highest quality solutions.</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-3 mt-1">
                                    <i data-feather="check-circle" class="w-4 h-4 text-blue-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-1">Innovation</h4>
                                    <p class="text-blue-100">Staying ahead with cutting-edge technologies.</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-3 mt-1">
                                    <i data-feather="check-circle" class="w-4 h-4 text-blue-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-1">Partnership</h4>
                                    <p class="text-blue-100">Building long-term relationships with our clients.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="contact" class="py-20 bg-gradient-to-br from-gray-900 to-blue-900">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div class="text-white">
                    <h2 class="text-4xl md:text-5xl font-bold mb-6">
                        Let's Build Something Amazing Together
                    </h2>
                    <p class="text-xl text-gray-300 mb-8 leading-relaxed">
                        Ready to transform your business with cutting-edge technology? 
                        Get in touch with our team for a free consultation.
                    </p>

                    <div class="space-y-6">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                                <i data-feather="mail" class="w-6 h-6 text-white"></i>
                            </div>
                            <div>
                                <div class="font-semibold">Email</div>
                                <div class="text-gray-300">hello@teamstack.ng</div>
                            </div>
                        </div>

                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mr-4">
                                <i data-feather="phone" class="w-6 h-6 text-white"></i>
                            </div>
                            <div>
                                <div class="font-semibold">Phone</div>
                                <div class="text-gray-300">+234 (0) 9068664886</div>
                            </div>
                        </div>

                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-4">
                                <i data-feather="map-pin" class="w-6 h-6 text-white"></i>
                            </div>
                            <div>
                                <div class="font-semibold">Location</div>
                                <div class="text-gray-300">Kano, Nigeria</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-white p-8 rounded-2xl shadow-2xl">
                    <h3 class="text-2xl font-bold text-gray-900 mb-6">Start Your Project</h3>
                    <form id="contactForm" class="space-y-6">
                        <div>
                            <label for="name" class="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div>
                            <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address *
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                placeholder="Enter your email address"
                            />
                        </div>

                        <div>
                            <label for="company" class="block text-sm font-semibold text-gray-700 mb-2">
                                Company/Organization
                            </label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                placeholder="Enter your company name"
                            />
                        </div>

                        <div>
                            <label for="message" class="block text-sm font-semibold text-gray-700 mb-2">
                                Project Details *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows="4"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                                placeholder="Tell us about your project requirements..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            class="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-semibold text-lg inline-flex items-center justify-center group"
                        >
                            Send Message
                            <i data-feather="arrow-right" class="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"></i>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <footer class="bg-gray-900 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center">
                <div class="flex items-center justify-center space-x-2 mb-4">
                    <div class="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
                        <img src="logo.png" alt="TeamStack Logo" class="w-full h-full object-contain" />
                    </div>
                    <span class="text-3xl font-bold gradient-text">
                        TeamStack
                    </span>
                </div>
                <p class="text-gray-400 mb-6 max-w-2xl mx-auto">
                    Empowering businesses across Africa and beyond with world-class technology solutions. 
                    Your success is our mission.
                </p>
                <div class="border-t border-gray-800 pt-6">
                    <p class="text-gray-500">
                        © 2024 TeamStack. All rights reserved. Made with ❤️ in Nigeria.
                    </p>
                </div>
            </div>
        </div>
    </footer>

    <script>
        feather.replace();
        AOS.init();
        
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const form = e.target;
            const formData = new FormData(form);
            const submitBtn = form.querySelector('button[type="submit"]');
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
            
            // Simulate form submission
            setTimeout(() => {
                // Reset form
                form.reset();
                
                // Show success message
                const formContainer = form.parentElement;
                formContainer.innerHTML = `
                    <div class="text-center py-8">
                        <i data-feather="check-circle" class="w-16 h-16 text-green-500 mx-auto mb-4"></i>
                        <h4 class="text-xl font-semibold text-gray-900 mb-2">Thank You!</h4>
                        <p class="text-gray-600">We'll get back to you within 24 hours.</p>
                    </div>
                `;
                
                feather.replace();
            }, 1500);
        });
    </script>
</body>
</html>

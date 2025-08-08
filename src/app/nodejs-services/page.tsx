import { Metadata } from 'next';
import { Code2, Server, Zap, Shield, Users, CheckCircle, ArrowRight, Clock, Award, Globe } from 'lucide-react';
import GradientText from '@/components/ui/GradientText';
import { FadeIn } from '@/components/ui/animations';
import ContactForm from '@/components/sections/contact/ContactForm';

export const metadata: Metadata = {
  title: "Hire Node.js Developer in New York | Expert Node.js Development Services",
  description: "Hire dedicated Node.js developers in New York. Expert Node.js programmers for scalable backend development, API creation, and real-time applications. Get started with our risk-free trial.",
  keywords: [
    "hire node.js developer",
    "hire node developers", 
    "hire node.js programmers",
    "hire dedicated node.js developer",
    "hire node.js development services",
    "hire node.js development agency",
    "node.js developers hire",
    "hire nodejs developer",
    "hire dedicated nodejs developers",
    "node.js programmers",
    "New York node.js developers"
  ],
  openGraph: {
    title: "Hire Node.js Developer in New York | Expert Node.js Development Services",
    description: "Hire dedicated Node.js developers in New York. Expert Node.js programmers for scalable backend development.",
    url: 'https://hireelite.dev/nodejs-services',
  },
};

export default function NodeJSServicesPage() {
  const services = [
    {
      icon: Server,
      title: "Backend API Development",
      description: "Build robust, scalable APIs with Express.js, Fastify, and modern Node.js frameworks for your applications.",
      features: ["RESTful APIs", "GraphQL Integration", "Microservices Architecture", "Database Integration"]
    },
    {
      icon: Zap,
      title: "Real-time Applications",
      description: "Create high-performance real-time applications using WebSockets, Socket.io, and event-driven architecture.",
      features: ["Live Chat Systems", "Real-time Analytics", "Collaborative Tools", "Gaming Applications"]
    },
    {
      icon: Shield,
      title: "Enterprise Solutions",
      description: "Develop secure, enterprise-grade Node.js applications with advanced security and performance optimization.",
      features: ["Authentication Systems", "Data Security", "Performance Optimization", "Scalable Architecture"]
    },
    {
      icon: Globe,
      title: "Cloud & DevOps",
      description: "Deploy and manage Node.js applications on AWS, Azure, Google Cloud with CI/CD pipelines.",
      features: ["Cloud Deployment", "Container Orchestration", "Monitoring & Logging", "Auto-scaling"]
    }
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: "Expert Node.js Developers",
      description: "Our Node.js programmers have 5+ years of experience building production-ready applications."
    },
    {
      icon: Clock,
      title: "Quick Project Start",
      description: "Hire dedicated Node.js developers who can start within 48 hours and integrate seamlessly."
    },
    {
      icon: Shield,
      title: "Risk-Free Trial",
      description: "Try our Node.js development services with a 1-week risk-free trial period."
    },
    {
      icon: Users,
      title: "Dedicated Team",
      description: "Get a dedicated Node.js development team that works exclusively on your project."
    }
  ];

  const technologies = [
    "Node.js", "Express.js", "Fastify", "NestJS", "Socket.io", "MongoDB", 
    "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS", "GraphQL"
  ];

  const processSteps = [
    {
      step: "01",
      title: "Requirements Analysis",
      description: "We analyze your project requirements and recommend the best Node.js architecture and technologies."
    },
    {
      step: "02", 
      title: "Developer Matching",
      description: "Get matched with pre-vetted Node.js developers who have experience in your industry and tech stack."
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Our Node.js programmers build your application with comprehensive testing and code reviews."
    },
    {
      step: "04",
      title: "Deployment & Support",
      description: "We deploy your Node.js application and provide ongoing maintenance and support services."
    }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Node.js Development Services",
    "description": "Professional Node.js development services in New York. Hire dedicated Node.js developers for backend development, API creation, and real-time applications.",
    "provider": {
      "@type": "Organization",
      "name": "HireElite",
      "url": "https://hireelite.dev"
    },
    "areaServed": "New York",
    "serviceType": "Software Development"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      
      <main className="min-h-screen pt-32 pb-20">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 via-purple-50/10 to-pink-50/20 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDEwMSwgMTAwLCAyNTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30 dark:opacity-20" />

          <div className="container relative mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <FadeIn>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 mb-8">
                  <Server className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Node.js Development Services</span>
                </div>

                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                  Hire Node.js Developer <GradientText>Experts in New York</GradientText>
                </h1>

                <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  Hire dedicated Node.js developers and programmers for scalable backend development, 
                  API creation, and real-time applications. Start with our risk-free trial period.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
                  <button className="group relative overflow-hidden px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-green-600 to-blue-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                    <a href="#contact" className="relative z-10 flex items-center justify-center">
                      Hire Node.js Developer Now
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </button>

                  <button className="group px-8 py-4 text-lg font-medium text-gray-900 dark:text-white bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-700 rounded-full hover:shadow-xl transition-all duration-300">
                    <a href="#services" className="flex items-center">
                      <Code2 className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                      View Services
                    </a>
                  </button>
                </div>

                <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                  {[
                    "Risk-Free Trial",
                    "48h Project Start", 
                    "Dedicated Developers",
                    "24/7 Support"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {item}
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <FadeIn>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  Node.js Development <GradientText>Services We Offer</GradientText>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  When you hire Node.js programmers from HireElite, you get comprehensive 
                  development services tailored to your business needs.
                </p>
              </FadeIn>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <FadeIn key={service.title} delay={index * 100}>
                    <div className="group relative h-full">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity" />
                      
                      <div className="relative h-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-blue-500 text-white mb-6 group-hover:scale-110 transition-transform">
                          <Icon className="w-8 h-8" />
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                          {service.title}
                        </h3>
                        
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                          {service.description}
                        </p>

                        <div className="space-y-2">
                          {service.features.map((feature) => (
                            <div key={feature} className="flex items-center">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                              <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <FadeIn>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  Node.js <GradientText>Technologies We Master</GradientText>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Our Node.js developers are experts in the latest technologies and frameworks 
                  to build modern, scalable applications.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={200}>
              <div className="flex flex-wrap justify-center gap-4">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-6 py-3 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-full border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-green-50 dark:hover:bg-green-900/30 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <FadeIn>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  Why Hire Node.js Developers <GradientText>From HireElite?</GradientText>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  When you hire dedicated Node.js developers from us, you get more than just coding expertise.
                </p>
              </FadeIn>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseUs.map((item, index) => {
                const Icon = item.icon;
                return (
                  <FadeIn key={item.title} delay={index * 100}>
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-blue-500 text-white mb-6">
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {item.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <FadeIn>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  Our Node.js Development <GradientText>Process</GradientText>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  From concept to deployment, here's how we deliver exceptional Node.js solutions.
                </p>
              </FadeIn>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <FadeIn key={step.step} delay={index * 100}>
                  <div className="relative">
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-blue-500 text-white text-xl font-bold mb-6">
                        {step.step}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {step.description}
                      </p>
                    </div>

                    {index < processSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-[calc(50%+4rem)] right-0 h-0.5">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20" />
                        <div className="absolute right-0 -top-1 w-2 h-2 rounded-full bg-blue-500" />
                      </div>
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <FadeIn>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  Ready to Hire Node.js Developer <GradientText>Experts?</GradientText>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Get started with our Node.js development services today. 
                  Contact us to hire dedicated Node.js programmers for your project.
                </p>
              </FadeIn>
            </div>

            <div className="max-w-2xl mx-auto">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
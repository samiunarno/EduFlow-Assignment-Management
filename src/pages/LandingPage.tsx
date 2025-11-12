import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Shield, 
  Clock, 
  Users, 
  FileCheck, 
  Mail,
  ArrowRight,
  CheckCircle,
  Star,
  BookOpen,
  UserCheck,
  FileText
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Secure Authentication",
      description: "Role-based access with JWT authentication and admin approval workflow"
    },
    {
      icon: <FileCheck className="h-8 w-8" />,
      title: "Smart Validation",
      description: "Automatic file validation with custom naming requirements and format checking"
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: "Email Integration",
      description: "Submissions are automatically emailed to monitors - no local storage needed"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Deadline Management",
      description: "Automatic deadline enforcement with real-time submission status tracking"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Multi-Role Dashboard",
      description: "Tailored interfaces for administrators, monitors, and students"
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Assignment Tracking",
      description: "Complete assignment lifecycle management with detailed analytics"
    }
  ];

  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "Professor of Computer Science",
      content: "EduFlow has transformed how we handle assignment submissions. The automated email system saves hours of manual work.",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      role: "Teaching Assistant",
      content: "The role-based dashboard makes monitoring student progress incredibly efficient. Best tool we've used!",
      rating: 5
    },
    {
      name: "Emma Thompson",
      role: "Graduate Student",
      content: "Finally, a submission system that actually works! The Chinese filename validation is perfect for our international program.",
      rating: 5
    }
  ];

  const steps = [
    {
      icon: <UserCheck className="h-8 w-8" />,
      title: "Register & Get Approved",
      description: "Create your account and wait for admin approval to ensure security"
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "View Assignments",
      description: "Access your role-specific dashboard to see all relevant assignments"
    },
    {
      icon: <FileCheck className="h-8 w-8" />,
      title: "Submit & Track",
      description: "Upload files with automatic validation and track submission status"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hero-pattern overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              className="floating-animation inline-block mb-8"
            >
              <GraduationCap className="h-20 w-20 text-blue-600 mx-auto" />
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Modern Assignment</span>
              <br />
              <span className="text-gray-900">Management System</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Streamline your educational workflow with secure file submission, 
              role-based dashboards, and automated email integration. 
              Built for the modern classroom.
            </p>
            
            <motion.div
              variants={stagger}
              initial="initial"
              animate="animate"
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.div variants={fadeIn}>
                <Link to="/register" className="btn-primary inline-flex items-center space-x-2">
                  <span>Get Started Free</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </motion.div>
              
              <motion.div variants={fadeIn}>
                <Link to="/login" className="btn-secondary">
                  Sign In
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 floating-animation"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 floating-animation" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-20 w-16 h-16 bg-green-200 rounded-full opacity-20 floating-animation" style={{ animationDelay: '4s' }}></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features for <span className="gradient-text">Modern Education</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage assignments efficiently, securely, and at scale
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="card group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get started in three simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center relative"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-6">
                  {step.icon}
                </div>
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full">
                    <div className="w-full h-0.5 bg-gray-200">
                      <div className="w-0 h-full bg-blue-600 animate-pulse"></div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What <span className="gradient-text">Educators</span> Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of educators who trust EduFlow for their assignment management
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Classroom?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Join the educational revolution with secure, efficient assignment management
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/register" 
                className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center space-x-2"
              >
                <span>Start Your Free Account</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              
              <Link 
                to="/login" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300"
              >
                Sign In Now
              </Link>
            </div>
            
            <div className="flex items-center justify-center space-x-6 mt-8 text-blue-100">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5" />
                <span>Setup in Minutes</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
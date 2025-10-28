import React from "react";
import { Target, Lightbulb, Users, Award, Heart, Zap } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Target size={32} />,
      title: "Performance First",
      description: "Every product is engineered with cutting-edge technology to enhance your athletic performance."
    },
    {
      icon: <Lightbulb size={32} />,
      title: "Innovation",
      description: "We constantly push boundaries, researching and developing new materials and designs."
    },
    {
      icon: <Users size={32} />,
      title: "Community",
      description: "Building a global community of athletes who inspire and support each other."
    },
    {
      icon: <Heart size={32} />,
      title: "Sustainability",
      description: "Committed to eco-friendly practices and sustainable manufacturing processes."
    }
  ];

  const stats = [
    { number: "500K+", label: "Active Customers" },
    { number: "50+", label: "Countries Worldwide" },
    { number: "10+", label: "Years of Excellence" },
    { number: "98%", label: "Customer Satisfaction" }
  ];

  const team = [
    {
      name: "Chiraath Madahapola",
      role: "Founder & CEO",
      gradient: "from-orange-400 to-orange-600"
    },
    {
      name: "Amantha Tharusha",
      role: "Head of Design",
      gradient: "from-blue-400 to-blue-600"
    },
    {
      name: "Ninura Nuwanjith",
      role: "Chief Technology Officer",
      gradient: "from-purple-400 to-purple-600"
    },
    {
      name: "David Martinez",
      role: "Head of Sustainability",
      gradient: "from-green-400 to-green-600"
    }
  ];

  const timeline = [
    {
      year: "2015",
      title: "The Beginning",
      description: "Founded with a vision to revolutionize athletic wear with premium, performance-driven designs."
    },
    {
      year: "2017",
      title: "Global Expansion",
      description: "Expanded to 20 countries, bringing our innovative products to athletes worldwide."
    },
    {
      year: "2020",
      title: "Sustainability Initiative",
      description: "Launched our eco-friendly line using recycled materials and sustainable practices."
    },
    {
      year: "2023",
      title: "Technology Integration",
      description: "Introduced smart fabric technology with moisture-wicking and temperature control."
    },
    {
      year: "2025",
      title: "Future Forward",
      description: "Continuing to innovate with AI-driven design and personalized athletic wear."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-gray-50">
        <div className="px-4 md:px-8 lg:px-16 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Empowering Athletes{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Worldwide
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              We believe that everyone deserves athletic wear that performs as hard as they do. 
              Our mission is to create premium, innovative products that inspire confidence and enhance performance.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 md:px-8 lg:px-16 py-20 bg-black text-white">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="px-4 md:px-8 lg:px-16 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">Our Story</h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              Shuttle Pool was born from a simple observation: athletes deserved better. 
              Our founder, a professional marathon runner, struggled to find gear that combined 
              true performance with contemporary style. Most athletic wear either looked great 
              but underperformed, or performed well but lacked aesthetic appeal.
            </p>
            <p>
              In 2015, we set out to change that. We assembled a team of textile engineers, 
              professional athletes, and fashion designers to create something entirely new. 
              Our first collection launched with just five products, but each one was meticulously 
              crafted using innovative fabrics and cutting-edge construction techniques.
            </p>
            <p>
              Today, we're proud to serve over 500,000 athletes across 50 countries. Every product 
              we create is tested by real athletes in real conditions. We've never compromised on 
              quality, and we never will.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-4 md:px-8 lg:px-16 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Our Values</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            These core principles guide everything we do, from product design to customer service
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 hover:shadow-xl transition">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="px-4 md:px-8 lg:px-16 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Our Journey</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 to-orange-600 hidden md:block" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className="relative pl-0 md:pl-24">
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-5 w-8 h-8 bg-orange-600 rounded-full items-center justify-center text-white font-bold text-sm">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                  
                  <div className="bg-white rounded-xl p-8 hover:shadow-xl transition">
                    <div className="text-orange-600 font-bold text-2xl mb-2">{item.year}</div>
                    <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-4 md:px-8 lg:px-16 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Meet Our Team</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            The passionate people behind our innovative products and exceptional service
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className={`relative h-80 rounded-xl overflow-hidden mb-4 bg-gradient-to-br ${member.gradient}`}>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 md:px-8 lg:px-16 py-20">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-black to-gray-900 rounded-2xl p-12 text-center text-white">
          <Zap className="mx-auto mb-6 text-orange-500" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Journey</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of a community that's redefining what athletic wear can be. 
            Experience the difference that premium quality and innovative design can make.
          </p>
          <button className="px-8 py-4 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition">
            Shop Our Collection
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
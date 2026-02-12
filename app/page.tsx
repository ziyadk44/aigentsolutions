"use client"; // needed because Framer Motion uses client-side hooks

import { motion } from "framer-motion";
export default function Home() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden bg-gradient-to-r from-[#050816] via-[#0A0F2C] to-[#140A28] bg-[length:200%_200%] animate-[gradientMove_5s_ease_infinite]">


      {/* Background Glow Effects */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-600 opacity-30 blur-[200px] rounded-full"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-600 opacity-30 blur-[200px] rounded-full"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-16 py-6">
        <h1 className="text-3xl font-semibold tracking-wide">
          {/* AI<span className="text-teal-500">Gent</span> */}
          AI<span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">Gent</span>
        </h1>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#" className="hover:text-white transition">Services</a>
          <a href="#" className="hover:text-white transition">Process</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>

        <button className="bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="relative z-10 px-6 md:px-16 pt-24 pb-32 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount : 0.2}}
        transition={{ duration: 1 }}
      >
       
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Redefining <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Financial Intelligence</span>
        </h1>

        <p className="mt-8 text-gray-400 max-w-2xl mx-auto text-lg">
          We combine advanced financial analytics with strategic consulting 
          to help businesses unlock sustainable growth and precision decision-making.
        </p>

        <div className="mt-10 flex justify-center gap-6">
          <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent text-xl font-medium">Book Consultation</span>
          </button>
          <button className="border border-gray-600 px-8 py-3 rounded-full hover:bg-white hover:text-black transition">
            Learn More
          </button>
        </div>
      
      </motion.section>

      {/* Glass Feature Section */}
      <motion.section
        className="relative z-10 px-6 md:px-16 pb-32 grid md:grid-cols-3 gap-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount : 0.5}}
        transition={{ duration: 1, delay: 0.2 }}
      >
        
          {[
            {
              title: "AI-Powered Forecasting",
              desc: "Predictive financial modeling using data intelligence."
            },
            {
              title: "Strategic Tax Engineering",
              desc: "Advanced compliance structuring for global businesses."
            },
            {
              title: "Performance Optimization",
              desc: "Maximize margins through analytics-driven insights."
            }
          ].map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        
      </motion.section>

      {/* Stats Section */}
      <section className="relative z-10 px-6 md:px-16 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { value: "98%", label: "Client Satisfaction" },
            { value: "35%", label: "Average Growth Increase" },
            { value: "120+", label: "Global Clients" },
            { value: "10+", label: "Years Expertise" }
          ].map((stat, i) => (
            <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}           // start invisible and below
            whileInView={{ opacity: 1, y: 0 }}       // animate into place on scroll
            viewport={{ once: true, amount: 0.3 }}   // triggers when 30% visible
            transition={{ duration: 0.8, delay: i * 0.2 }} // stagger each stat
          >
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                {stat.value}
              </h2>
              <p className="text-gray-400 mt-3 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <motion.section
      className="relative z-10 px-6 md:px-16 pb-24"
      initial={{ opacity: 0, y: 50 }}             // starts invisible, slightly below
      whileInView={{ opacity: 1, y: 0 }}         // animates into place on scroll
      viewport={{ once: true, amount: 0.3 }}     // triggers when 30% visible
      transition={{ duration: 1 }}               // smooth transition
    >
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 backdrop-blur-xl p-16 rounded-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Elevate Your Financial Strategy?
          </h2>
          <button className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 px-10 py-4 rounded-full font-semibold hover:opacity-90 transition">
            Start Now
          </button>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-10 text-center text-gray-500 text-sm">
        © 2026 AIGent. All rights reserved.
      </footer>

    </main>
  );
}

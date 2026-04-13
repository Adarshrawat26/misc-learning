import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Users, Briefcase, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CareerLandingPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center">
      {/* Hero Section */}
      <section className="text-center py-20 max-w-3xl">
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent"
        >
          Unlock Your Future
        </motion.h1>
        <p className="text-lg text-gray-400 mt-4">
          AI-driven career counseling, mentorship, and project-based learning—personalized for your growth.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Button className="bg-white text-black px-6 py-3 rounded-full hover:bg-gray-300">Get Started</Button>
          <Button variant="ghost" className="text-gray-400 hover:text-white">Explore Mentors</Button>
        </div>
      </section>

      {/* Search & Features */}
      <section className="flex flex-col items-center py-12 w-full">
        <div className="relative w-full max-w-lg">
          <Input 
            placeholder="Find mentors, projects, careers..." 
            className="pr-10 bg-gray-900 text-white border-none rounded-full px-4 py-3 focus:ring-2 focus:ring-indigo-500" 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-5xl">
          {[
            { title: "Career Assessment", icon: Briefcase, desc: "AI-powered insights to shape your career path." },
            { title: "Mentor Network", icon: Users, desc: "Connect with industry experts for 1-on-1 guidance." },
            { title: "Project Learning", icon: Star, desc: "Gain real-world experience through curated projects." }
          ].map((feature, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-gray-900 p-6 rounded-xl flex flex-col items-center text-center hover:bg-gray-800 transition"
            >
              <feature.icon size={36} className="text-indigo-400" />
              <h3 className="text-xl font-semibold mt-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm mt-2">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

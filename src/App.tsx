import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  User, 
  Briefcase, 
  GraduationCap, 
  Cpu, 
  Youtube,
  Facebook,
  Instagram,
  Wrench,
  Store,
  Pill,
  Activity,
  MonitorPlay,
  ExternalLink
} from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const InfoItem = ({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href?: string }) => (
  <div className="flex items-start gap-3">
    <div className="text-cyan-400 mt-0.5">{icon}</div>
    <div>
      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{label}</p>
      {href ? (
        <a href={href} className="text-slate-200 hover:text-cyan-400 transition-colors font-medium">{value}</a>
      ) : (
        <p className="text-slate-200 font-medium">{value}</p>
      )}
    </div>
  </div>
);

export default function App() {
  const [age, setAge] = useState(0);

  useEffect(() => {
    const birthDate = new Date('2005-04-15');
    const today = new Date();
    let currentAge = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        currentAge--;
    }
    setAge(currentAge);
  }, []);

  const experiences = [
    {
      title: "Pharmacy Salesman & System Operator",
      company: "Al Shoruq Care Pharmacy",
      duration: "2 Years (Night Duty)",
      icon: <Pill className="w-5 h-5" />,
      description: "Managed pharmacy sales and operated the system during night shifts."
    },
    {
      title: "Cashier & Medicine Purchaser",
      company: "Nadeem Medical Store",
      duration: "3 Years",
      icon: <Activity className="w-5 h-5" />,
      description: "Handled cash transactions and managed the purchasing of medicines."
    },
    {
      title: "Business Partner",
      company: "Online Garments Shop",
      duration: "Ongoing",
      icon: <Store className="w-5 h-5" />,
      description: "Co-managed an online garments business, handling operations and sales."
    },
    {
      title: "Electrician",
      company: "Freelance / Local",
      duration: "3 Years",
      icon: <Wrench className="w-5 h-5" />,
      description: "Provided electrical repair and installation services."
    }
  ];

  const computerSkills = [
    "Basic Computer Course",
    "Graphics Designing Course",
    "Basic Video Editing",
    "Computer Repairing"
  ];

  const aiSkills = [
    "AI Prompt Engineering",
    "AI Video Generation",
    "Illusion & Creative Content",
    "AI Image Generation",
    "AI Tools for Content Creation"
  ];

  const socialLinks = [
    {
      name: "YouTube",
      url: "https://www.youtube.com/@MrMutahir786",
      icon: <Youtube className="w-6 h-6" />,
      color: "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border-red-500/20",
      description: "AI & Illusion Videos"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/search/top?q=m%20mutahir%20aurangzaib",
      icon: <Facebook className="w-6 h-6" />,
      color: "bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white border-blue-500/20",
      description: "M Mutahir Aurangzaib"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/MrMutahir786",
      icon: <Instagram className="w-6 h-6" />,
      color: "bg-pink-500/10 text-pink-500 hover:bg-pink-500 hover:text-white border-pink-500/20",
      description: "@MrMutahir786"
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@Mr.Mutahir786",
      icon: <TikTokIcon className="w-6 h-6" />,
      color: "bg-cyan-500/10 text-cyan-500 hover:bg-cyan-500 hover:text-white border-cyan-500/20",
      description: "@Mr.Mutahir786"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-slate-200 font-sans selection:bg-cyan-500/30 pb-20">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-900/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 pt-12">
        
        {/* Left Column (Profile) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-4 space-y-8"
        >
          {/* Profile Card */}
          <div className="bg-slate-900/40 rounded-3xl p-8 border border-slate-800/50 backdrop-blur-md shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500"></div>
            
            <div className="relative w-48 h-48 mx-auto mb-8 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
              <img 
                src="/profile.jpg" 
                alt="M Mutahir Zaib" 
                onError={(e) => {
                  e.currentTarget.src = "https://picsum.photos/seed/mutahir/400/400";
                }}
                className="relative w-full h-full object-cover rounded-full border-4 border-slate-900 shadow-xl"
              />
            </div>
            
            <h1 className="text-3xl font-bold text-center text-white mb-2 tracking-tight">M Mutahir Zaib</h1>
            <p className="text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-semibold mb-8 text-lg">
              AI Creator & Pharmacy Professional
            </p>
            
            <div className="space-y-5">
              <InfoItem icon={<User className="w-5 h-5"/>} label="Father's Name" value="Aurang Zaib" />
              <InfoItem icon={<Calendar className="w-5 h-5"/>} label="Date of Birth" value={`15/04/2005 (${age} Years Old)`} />
              <InfoItem icon={<Mail className="w-5 h-5"/>} label="Email" value="mirzamutahirzaib@gmail.com" href="mailto:mirzamutahirzaib@gmail.com" />
              <InfoItem icon={<Phone className="w-5 h-5"/>} label="Phone" value="03252870990" href="tel:03252870990" />
              <InfoItem icon={<MapPin className="w-5 h-5"/>} label="Address" value="People's Town St # 8 house # P467 Samundri Road Abdullah Bridge Faisalabad" />
            </div>
          </div>

          {/* Education */}
          <div className="bg-slate-900/40 rounded-3xl p-8 border border-slate-800/50 backdrop-blur-md shadow-xl">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                <GraduationCap className="w-5 h-5"/>
              </div>
              Education
            </h2>
            <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-700/50">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Matriculation</h3>
                <p className="text-cyan-400 text-sm font-medium">Passed</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column (Content) */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="lg:col-span-8 space-y-8"
        >
          {/* AI Skills & Intro */}
          <motion.div variants={itemVariants} className="bg-slate-900/40 rounded-3xl p-8 border border-slate-800/50 backdrop-blur-md shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                <Cpu className="w-6 h-6"/>
              </div>
              AI Expertise & Creative Vision
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6 text-lg">
              I am passionate about leveraging Artificial Intelligence to create unique, illusionary, and highly creative video content. My YouTube channel, <strong>MrMutahir786</strong>, is dedicated to exploring the boundaries of AI tools to produce engaging digital experiences.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiSkills.map(skill => (
                <div key={skill} className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-xl border border-slate-700/30">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                  <span className="text-slate-200 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="bg-slate-900/40 rounded-3xl p-8 border border-slate-800/50 backdrop-blur-md shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400">
                <MonitorPlay className="w-6 h-6"/>
              </div>
              Connect With Me
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {socialLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 group ${link.color}`}
                >
                  <div className="p-3 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors">
                    {link.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{link.name}</h3>
                    <p className="text-sm opacity-80 line-clamp-1">{link.description}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Computer Skills */}
          <motion.div variants={itemVariants} className="bg-slate-900/40 rounded-3xl p-8 border border-slate-800/50 backdrop-blur-md shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
                <MonitorPlay className="w-6 h-6"/>
              </div>
              Computer Skills
            </h2>
            <div className="flex flex-wrap gap-3">
              {computerSkills.map(skill => (
                <span key={skill} className="px-5 py-2.5 bg-slate-800/50 text-slate-200 rounded-xl text-sm font-medium border border-slate-700/50 hover:border-green-500/50 hover:bg-slate-800 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div variants={itemVariants} className="bg-slate-900/40 rounded-3xl p-8 border border-slate-800/50 backdrop-blur-md shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="p-2 bg-orange-500/20 rounded-lg text-orange-400">
                <Briefcase className="w-6 h-6"/>
              </div>
              Professional Experience
            </h2>
            
            <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 md:border-none space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8 md:pl-0 md:grid md:grid-cols-5 gap-6 items-start">
                  {/* Timeline Dot for Mobile */}
                  <div className="md:hidden absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-slate-900 border-2 border-orange-500"></div>
                  
                  {/* Duration (Desktop) */}
                  <div className="hidden md:block col-span-1 text-right pt-4">
                    <span className="text-sm font-bold text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700/50">{exp.duration}</span>
                  </div>

                  {/* Content */}
                  <div className="col-span-4 bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50 relative group hover:border-orange-500/30 transition-colors">
                    {/* Timeline Dot for Desktop */}
                    <div className="hidden md:flex absolute -left-[45px] top-4 w-10 h-10 rounded-full bg-slate-900 border-2 border-slate-700 items-center justify-center text-slate-400 group-hover:border-orange-500 group-hover:text-orange-400 transition-colors z-10">
                      {exp.icon}
                    </div>
                    {/* Desktop Line */}
                    {index !== experiences.length - 1 && (
                      <div className="hidden md:block absolute -left-[26px] top-14 bottom-[-40px] w-0.5 bg-slate-800 group-hover:bg-orange-500/20 transition-colors z-0"></div>
                    )}

                    <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                    <h4 className="text-orange-400 font-medium mb-3">{exp.company}</h4>
                    <p className="text-slate-400 text-sm md:hidden mb-4 inline-block bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-700/50">{exp.duration}</p>
                    <p className="text-slate-300 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}

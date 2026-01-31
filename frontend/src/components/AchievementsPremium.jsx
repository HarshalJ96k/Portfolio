import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Trophy, Award, Star, Medal } from 'lucide-react';

const AchievementsPremium = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const achievements = [
    {
      icon: Trophy,
      title: 'Android Development Certification',
      description: 'Completed comprehensive Android development training focusing on modern app architecture',
      year: '2024',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Award,
      title: 'Full Stack Web Development',
      description: 'Mastered full-stack development with PHP, MySQL, and modern JavaScript frameworks',
      year: '2024',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Medal,
      title: 'Internship Excellence',
      description: 'Recognized for outstanding performance at Mount Reach Solution during Android internship',
      year: '2024',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Star,
      title: 'Project Innovation',
      description: 'Developed innovative solutions including PolyCampus and SafarMitra with real-world impact',
      year: '2024',
      color: 'from-blue-500 to-purple-600'
    }
  ];

  const testimonials = [
    {
      quote: "Harshal is an exceptional developer with a keen eye for detail and a passion for creating innovative solutions. His work on our Android project exceeded expectations.",
      author: "Mount Reach Solution",
      role: "Internship Supervisor",
      avatar: "https://ui-avatars.com/api/?name=MR&background=0ea5e9&color=fff&size=80"
    },
    {
      quote: "A talented full-stack developer who brings both technical expertise and creative problem-solving to every project. His PolyCampus system was impressive.",
      author: "Project Lead",
      role: "Technical Mentor",
      avatar: "https://ui-avatars.com/api/?name=PL&background=8b5cf6&color=fff&size=80"
    }
  ];

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative py-24 bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium mb-4"
          >
            Milestones & Recognition
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Achievements &{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-600 bg-clip-text text-transparent">
              Testimonials
            </span>
          </motion.h2>
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-600 mx-auto rounded-full"
          />
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative group"
              >
                {/* Glow Effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${achievement.color} rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300`} />
                
                {/* Achievement Card */}
                <div className="relative p-6 bg-gray-900/60 backdrop-blur-md border border-gray-800 group-hover:border-purple-500/50 rounded-2xl transition-all duration-300 h-full flex flex-col">
                  {/* Icon */}
                  <div className="mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  
                  {/* Year Badge */}
                  <div className="mb-3">
                    <span className={`inline-block px-3 py-1 bg-gradient-to-r ${achievement.color} text-white text-xs font-bold rounded-full`}>
                      {achievement.year}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed flex-1">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            What People Say
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="relative group"
              >
                {/* Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
                
                {/* Testimonial Card */}
                <div className="relative p-8 bg-gray-900/60 backdrop-blur-md border border-gray-800 group-hover:border-purple-500/50 rounded-2xl transition-all duration-300">
                  {/* Quote Icon */}
                  <div className="text-5xl text-purple-500/30 mb-4 font-serif">“</div>
                  
                  {/* Quote */}
                  <p className="text-gray-300 leading-relaxed mb-6 italic">
                    {testimonial.quote}
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full border-2 border-purple-500 mr-4"
                    />
                    <div>
                      <div className="text-white font-semibold">{testimonial.author}</div>
                      <div className="text-gray-500 text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsPremium;
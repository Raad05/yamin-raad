"use client";

import { motion } from "motion/react";

const VolunteerExperienceSection = () => {
  const volunteerActivities = [
    {
      id: 1,
      organization: "Robotics Club of BRAC University",
      role: "Assistant Director of IT",
      duration: "Jan 2020 - Dec 2023",
      cause: "Robotics & Technology Education",
      description:
        "Led IT operations and mentored students in robotics, embedded systems, and technical project development. Organized workshops and national competitions.",
      impact: "Mentored 20+ juniors, organized events for 500+ participants",
      color: "from-[#ff6b35] to-[#d63447]",
    },
    {
      id: 2,
      organization: "IEEE BRACU CS Student Branch",
      role: "General Member",
      duration: "Jan 2020 - Apr 2020",
      cause: "Technology Community",
      description:
        "Organized seminars and webinars on emerging technologies, engaging students and industry professionals. Authored technical articles on tech trends.",
      impact: "Multiple tech seminars, technical article publications",
      color: "from-[#00d4ff] to-[#6c5ce7]",
    },
  ];

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#fdcb6e] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#fdcb6e] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#fdcb6e] text-sm tracking-wider">
              COMMUNITY IMPACT
            </div>
          </div>

          <h2 className="blade-title text-4xl md:text-6xl text-[#00d4ff] mb-8">
            VOLUNTEER EXPERIENCE
          </h2>

          <p className="blade-text text-white/70 text-lg max-w-2xl mx-auto">
            Giving back to the community through mentorship, education, and open
            source contributions
          </p>
        </motion.div>

        {/* Volunteer activities */}
        <div className="space-y-8">
          {volunteerActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="blade-border p-8 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] relative overflow-hidden"
            >
              {/* Background decoration */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${activity.color} opacity-10 rounded-full blur-xl`}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <h3 className="blade-title text-2xl text-white mb-2">
                      {activity.role}
                    </h3>
                    <div className="blade-text text-[#ff6b35] font-semibold text-lg">
                      {activity.organization}
                    </div>
                    <div className="blade-text text-white/60 text-sm">
                      {activity.cause} • {activity.duration}
                    </div>
                  </div>

                  <p className="blade-text text-white/80 leading-relaxed">
                    {activity.description}
                  </p>
                </div>

                <div className="text-center lg:text-right">
                  <div className="blade-border bg-black/30 p-6 inline-block">
                    <div className="blade-text text-[#00d4ff] font-semibold mb-2">
                      Impact
                    </div>
                    <div className="blade-text text-white/90 text-sm">
                      {activity.impact}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Community stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              label: "Students Mentored",
              value: "50+",
              color: "text-[#ff6b35]",
            },
            {
              label: "Open Source Contributions",
              value: "1000+",
              color: "text-[#00d4ff]",
            },
            {
              label: "Community Events",
              value: "75+",
              color: "text-[#fdcb6e]",
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              className="blade-border bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] p-6 text-center"
            >
              <div className={`blade-title text-3xl ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="blade-text text-white/80 text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VolunteerExperienceSection;

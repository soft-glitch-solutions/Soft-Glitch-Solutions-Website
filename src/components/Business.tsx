import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";

export const Business = () => {
  const divisions = [
    {
      name: "Soft Glitch Green",
      description: "Our eco-focused division dedicated to developing sustainable solutions and environmental technologies.",
      icon: "🌱",
      color: "bg-emerald-50 hover:bg-emerald-100",
      border: "border-emerald-100/60",
    },
    {
      name: "Soft Glitch Studios",
      description: "Gaming and media division creating immersive experiences and innovative digital content.",
      icon: "🎮",
      color: "bg-purple-50 hover:bg-purple-100",
      border: "border-purple-100/60",
    },
    {
      name: "Soft Glitch Support",
      description: "Technical support division providing expert assistance and solutions for all your technology needs.",
      icon: "🛠️",
      color: "bg-blue-50 hover:bg-blue-100",
      border: "border-blue-100/60",
    },
    {
      name: "Soft Glitch Learn",
      description: "Our NGO initiative focused on education and skill development for underserved communities.",
      icon: "📚",
      color: "bg-orange-50 hover:bg-orange-100",
      border: "border-orange-100/60",
    },
  ];

  return (
    <section className="py-24 md:py-28 bg-[#fbfbfd]">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        {/* Apple-style header */}
        <div className="text-center mb-20 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] mb-4"
          >
            Our Business Divisions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-lg md:text-xl text-[#6e6e73] font-light max-w-2xl mx-auto"
          >
            Specialized teams driving innovation across multiple sectors
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {divisions.map((division, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <Card
                className={`
                  h-full rounded-3xl border ${division.border}
                  ${division.color}
                  shadow-[0_4px_20px_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.03)]
                  transition-all duration-300
                  hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18),0_8px_24px_-8px_rgba(0,0,0,0.06)]
                  hover:-translate-y-1
                `}
              >
                <CardContent className="p-7 md:p-8">
                  <div className="flex items-center mb-5">
                    <span className="text-5xl mr-4 leading-none">{division.icon}</span>
                    <h3 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight">
                      {division.name}
                    </h3>
                  </div>
                  <p className="text-[#3a3a3c] text-base leading-relaxed">
                    {division.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
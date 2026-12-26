import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import crechespotsLogo from "@/assets/crechespots-logo.png";
import uthuthoLogo from "@/assets/uthutho-logo.png";

export const Portfolio = () => {
  const innovations = [
    {
      name: "Recoza",
      description:
        "An open-source, South African green-tech mobile application designed to help unemployed youth earn income by organising community recycling through trusted networks of friends, family, and neighbours.",
      icon: "♻️",
    },
    {
      name: "Commiploy",
      description:
        "A business empowerment platform that equips local entrepreneurs with tools to grow and connect within their communities. Stimulates economic development and supports small enterprises.",
      icon: "💼",
    },
    {
      name: "Crechespots",
      description:
        "A user-friendly app helping parents find reliable creches and daycare centers. Enhances childcare accessibility and fosters trust in local childcare services.",
      logo: crechespotsLogo,
      link: "https://crechespots.co.za",
    },
    {
      name: "Uthutho",
      description:
        "A sustainable navigation system promoting eco-friendly travel and local tourism. Reduces carbon footprints while supporting regional businesses.",
      logo: uthuthoLogo,
      link: "https://uthutho.co.za",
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
            Our Innovations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-lg md:text-xl text-[#6e6e73] font-light max-w-2xl mx-auto"
          >
            Spanning multiple sectors, showcasing versatility and creativity
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {innovations.map((innovation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <Card
                className="
                  h-full rounded-3xl bg-white border border-black/[0.04]
                  shadow-[0_4px_20px_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.03)]
                  transition-all duration-300
                  hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18),0_8px_24px_-8px_rgba(0,0,0,0.06)]
                  hover:-translate-y-1
                "
              >
                <CardContent className="p-7 md:p-8">
                  <div className="flex items-center mb-5">
                    {innovation.logo ? (
                      <div className="mr-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5f5f7] p-2">
                        <img
                          src={innovation.logo}
                          alt={innovation.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="mr-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5f5f7]">
                        <span className="text-4xl leading-none">{innovation.icon}</span>
                      </div>
                    )}
                    <h3 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight">
                      {innovation.name}
                    </h3>
                  </div>
                  <p className="text-[#6e6e73] text-base leading-relaxed">
                    {innovation.description}
                  </p>
                  {innovation.link && (
                    <a
                      href={innovation.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex items-center mt-5 text-sm font-medium
                        text-[#1d1d1f] hover:text-[#000000]
                        transition-colors duration-200
                      "
                    >
                      Visit {innovation.name}
                      <span className="ml-1">→</span>
                    </a>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
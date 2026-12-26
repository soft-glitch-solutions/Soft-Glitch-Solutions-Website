import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Globe, Zap, Shield } from "lucide-react";
import { Link } from "react-router-dom";

export const WebsiteServicesSection = () => {
  const features = [
    {
      icon: Globe,
      title: "Professional Design",
      description: "Mobile-responsive websites with custom design elements",
    },
    {
      icon: Zap,
      title: "Competitive Pricing",
      description: "Packages starting from R2,500 with free domain and hosting",
    },
    {
      icon: Shield,
      title: "Ongoing Support",
      description: "Maintenance plans to keep your website secure and updated",
    },
  ];

  /* iPhone-style snappy spring */
  const iphoneSpring = {
    type: "spring",
    stiffness: 260,
    damping: 22,
    mass: 0.9,
  };

  /* Samsung One UI-style softer float */
  const samsungSpring = {
    type: "spring",
    stiffness: 180,
    damping: 20,
    mass: 1.1,
  };

  const headerReveal = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { ...samsungSpring },
    },
  };

  const cardReveal = {
    hidden: { opacity: 0, y: 28, scale: 0.96 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { ...iphoneSpring, delay: 0.1 + i * 0.1 },
    }),
  };

  return (
    <section className="py-24 md:py-28 bg-[#fbfbfd] overflow-hidden">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-20 md:mb-24">
          <motion.h2
            variants={headerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] mb-4"
          >
            Need a Professional Website?
          </motion.h2>
          <motion.p
            variants={headerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.08 }}
            className="text-lg md:text-xl text-[#6e6e73] font-light max-w-3xl mx-auto leading-relaxed"
          >
            Let us create a stunning, professional website for your business. From basic websites to e-commerce solutions, we have competitive packages to suit your needs.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{
                  y: -6,
                  scale: 1.015,
                  transition: { ...iphoneSpring, stiffness: 300, damping: 24 },
                }}
                whileTap={{
                  scale: 0.985,
                  transition: { ...samsungSpring, stiffness: 400, damping: 26 },
                }}
                className="
                  group rounded-3xl bg-white p-7 md:p-8 text-center
                  border border-black/[0.04]
                  shadow-[0_4px_20px_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.03)]
                  transition-shadow duration-300
                  hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18),0_8px_24px_-8px_rgba(0,0,0,0.06)]
                "
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5f5f7] transition-colors duration-300 group-hover:bg-[#e8e8ed]">
                  <Icon className="h-8 w-8 text-[#1d1d1f]" strokeWidth={1.75} />
                </div>
                <h3 className="text-xl font-semibold text-[#1d1d1f] tracking-tight mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#6e6e73] text-base leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ ...iphoneSpring, delay: 0.4 }}
          className="text-center"
        >
          <Link to="/website-services">
            <Button
              size="lg"
              className="
                rounded-full bg-[#1d1d1f] hover:bg-black text-white
                px-8 py-6 text-base font-medium
                shadow-[0_4px_20px_rgba(0,0,0,0.08)]
                transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.2)]
              "
            >
              View Our Website Packages
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
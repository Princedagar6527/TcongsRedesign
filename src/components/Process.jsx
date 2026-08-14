import React, { useState } from "react";

const steps = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "Business & Market Analysis",
    desc: "We understand your business goals, target audience, and competitors. This helps us define the right strategy to build a strong digital foundation.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Planning",
    subtitle: "Strategy & Architecture",
    desc: "We create detailed project plans, user flows, and system architecture to ensure smooth development and clear execution.",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1000&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Design",
    subtitle: "UI/UX & Branding",
    desc: "We design clean, modern, and user-friendly interfaces that engage your audience and perfectly represent your brand identity.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1000&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "Development",
    subtitle: "Web & App Development",
    desc: "We build fast, scalable, and secure websites and applications using modern technologies tailored to your business needs.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
  },
  {
    number: "05",
    title: "Testing",
    subtitle: "Quality Assurance",
    desc: "We test every feature to ensure performance, security, and usability across all devices before launch.",
    image: "/testing-image.jpg",
  },
  {
    number: "06",
    title: "Launch & Growth",
    subtitle: "Deployment & Marketing",
    desc: "After launch, we help you scale with SEO, digital marketing, and continuous optimization to grow your business online.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
  },
];

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 px-6 bg-[#0a0a0c] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h4 className="text-pink-600 font-bold tracking-widest text-sm mb-2 uppercase">
            Our Process, Your Growth
          </h4>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            From Idea to Scalable Digital <br className="hidden md:block" />{" "}
            Solution
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            At Tcongs Infotech, we follow a proven process to transform your
            ideas into high-performing digital products. From strategy to
            execution, we focus on delivering scalable and result-driven
            solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative">
          <div className="lg:col-span-7 relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-10 space-y-14 py-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative pl-8 md:pl-0 group cursor-pointer"
                onMouseEnter={() => setActiveStep(index)}
              >
                <div
                  className={`absolute -left-[35px] md:-left-[42px] top-1 text-sm font-bold w-8 h-8 flex items-center justify-center rounded-full border-2 z-10 transition-colors duration-300 ${
                    activeStep === index
                      ? "bg-pink-600 border-pink-600 text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]"
                      : "bg-black border-white/20 text-gray-500 group-hover:border-pink-400"
                  }`}
                >
                  {step.number}
                </div>

                <div
                  className={`transition-all duration-300 ${activeStep === index ? "opacity-100 translate-x-2" : "opacity-50 group-hover:opacity-80"}`}
                >
                  <h3
                    className={`text-2xl font-bold mb-1 ${activeStep === index ? "text-white" : "text-gray-400"}`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-pink-500 text-sm font-medium mb-2">
                    {step.subtitle}
                  </p>

                  <p className="text-gray-300 leading-relaxed max-w-lg">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden lg:block lg:col-span-5 relative h-full">
            <div className="sticky top-40 w-full h-[400px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white/5 p-2">
              <div className="w-full h-full relative rounded-xl overflow-hidden">
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>

                <div className="absolute bottom-6 left-6">
                  <span className="bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                    Step {steps[activeStep].number}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;

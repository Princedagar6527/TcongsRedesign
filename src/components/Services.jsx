import React from 'react';

const servicesList = [
  { subtitle: "FOR BUSINESSES", title: "Web & App Development" },
  { subtitle: "CUSTOM SOLUTIONS", title: "Software Development" },
  { subtitle: "ONLINE SELLERS", title: "E-commerce Solutions" },
  { subtitle: "GROWTH FOCUSED", title: "Digital Marketing" },
  { subtitle: "CREATIVE DESIGN", title: "Branding & UI/UX" },
  { subtitle: "SCALING BUSINESS", title: "Business Growth" }
];

const Services = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h4 className="text-pink-600 font-bold tracking-widest text-sm mb-2">WE ARE GREAT AT</h4>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Digital Solutions & Development Services</h2>
        <p className="text-gray-400">Scalable solutions for modern businesses</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-0">
        {servicesList.map((service, index) => (
          <div 
            key={index} 
            className="group border-b border-white/10 py-10 px-4 cursor-pointer hover:bg-white/5 transition-colors rounded-lg"
          >
            <p className="text-gray-400 text-sm font-semibold tracking-wider mb-2 group-hover:text-pink-400 transition-colors">{service.subtitle}</p>
            <h3 className="text-3xl font-bold text-gray-100 group-hover:translate-x-2 transition-transform duration-300">{service.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
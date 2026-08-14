import React, { useState } from 'react';

const faqs = [
  {
    question: "What services does Tcongs Infotech offer?",
    answer: "We offer web development, mobile app development, custom software solutions, eCommerce management, and digital marketing services to help businesses grow online."
  },
  {
    question: "How long does it take to build a website or app?",
    answer: "The timeline depends on the complexity of the project. Generally, a standard website takes 4-6 weeks, while complex apps may take longer."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes, we have a global footprint and work with clients from all over the world, ensuring smooth communication and timely delivery."
  },
  {
    question: "Can you help grow my business after development?",
    answer: "Absolutely. We offer digital marketing, SEO, and continuous maintenance services to ensure your product scales successfully."
  },
  {
    question: "What makes Tcongs Infotech different?",
    answer: "Our focus on scalability, modern technology stacks, and a dedicated team ensures you get a robust digital product, not just a standard template."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
      {/* Left Side */}
      <div>
        <h4 className="text-pink-600 font-bold tracking-widest text-sm mb-4">FAQS</h4>
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Questions? We’ve <br /> Got Answers</h2>
        <p className="text-gray-400 mb-10 max-w-md text-lg">
          Tcongs Infotech helps businesses grow with web development, mobile apps, eCommerce solutions, and digital marketing. Here are answers to common questions from our clients.
        </p>
        <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center gap-2">
          Book a Free Call 🚀 ↗
        </button>
      </div>

      {/* Right Side - Accordion */}
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`border rounded-xl transition-all duration-300 overflow-hidden ${openIndex === index ? 'border-pink-600 bg-white/5' : 'border-white/10 bg-transparent'}`}
          >
            <button 
              className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
              onClick={() => toggleFAQ(index)}
            >
              <span className="font-semibold text-lg">{faq.question}</span>
              <span className={`w-8 h-8 rounded flex items-center justify-center text-xl transition-colors ${openIndex === index ? 'bg-pink-600 text-white' : 'bg-white/10 text-gray-400'}`}>
                {openIndex === index ? '−' : '+'}
              </span>
            </button>
            
            {openIndex === index && (
              <div className="px-6 pb-6 text-gray-300 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
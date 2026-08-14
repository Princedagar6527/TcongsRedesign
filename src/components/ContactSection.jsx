import React from 'react';

const ContactSection = () => {
  return (
    <section className="py-16 px-6 bg-[#0a0a0c] text-white relative overflow-hidden">
   
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-pink-600/10 blur-[100px] rounded-full pointer-events-none z-0"></div>

     
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        
      
        <div className="space-y-6 lg:pr-8">
          <div>
            <h4 className="text-pink-600 font-bold tracking-widest text-xs mb-3 uppercase">Contact Us</h4>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Let’s Build Something You’ll Be Proud Of
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              Have a project in mind? Whether you need a website, mobile app, or digital solution, our team is ready to turn your ideas into reality.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <p className="text-gray-300 text-base">
              You'll hear from us within one business day.
            </p>
            <p className="text-gray-300 text-base">
              We'll understand your goals and requirements.
            </p>
            <p className="text-gray-300 text-base">
              You'll receive a clear proposal with pricing & timeline.
            </p>
          </div>
        </div>

        
      
        <div className="bg-[#111115] border border-white/10 p-6 md:p-8 rounded-xl shadow-2xl">
          <form className="space-y-4">
            
         
            <div>
              <input 
                type="text" 
                placeholder="Full Name*" 
                className="w-full bg-transparent border border-white/10 rounded-md p-3 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors placeholder-gray-500"
                required
              />
            </div>

        
            <div>
              <input 
                type="email" 
                placeholder="Email Address*" 
                className="w-full bg-transparent border border-white/10 rounded-md p-3 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors placeholder-gray-500"
                required
              />
            </div>

         
            <div className="flex border border-white/10 rounded-md focus-within:border-pink-500 transition-colors overflow-hidden">
              <div className="flex items-center gap-2 bg-transparent px-3 border-r border-white/10 cursor-pointer text-sm">
                <span>🇮🇳</span>
                <span className="text-gray-400 text-[10px]">▼</span>
              </div>
              <input 
                type="tel" 
                placeholder="Phone Number*" 
                className="w-full bg-transparent p-3 text-sm text-white focus:outline-none placeholder-gray-500"
                required
              />
            </div>

        
            <div>
              <textarea 
                placeholder="Tell us about your project*" 
                rows="3"
                className="w-full bg-transparent border border-white/10 rounded-md p-3 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors placeholder-gray-500 resize-none"
                required
              ></textarea>
            </div>

          
            <div>
              <input 
                type="text" 
                placeholder="Human Verification: 5 + 2 = " 
                className="w-full bg-transparent border border-white/10 rounded-md p-3 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors placeholder-gray-500"
                required
              />
            </div>

            
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold py-3 text-sm rounded-md hover:shadow-[0_0_15px_rgba(236,72,153,0.4)] transition-all transform hover:-translate-y-1 mt-2"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
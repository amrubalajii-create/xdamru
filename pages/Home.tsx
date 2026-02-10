
import React from 'react';
import PopulationCounter from '../components/PopulationCounter';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=2070&auto=format&fit=crop" 
            alt="Nature conservation landscape" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center text-white mt-20">
          <h1 className="text-5xl md:text-8xl font-bold mb-6 max-w-5xl mx-auto leading-[1.1] serif">
            Plastic Waste in India
          </h1>
          <p className="text-xl md:text-3xl font-light mb-12 max-w-3xl mx-auto opacity-90 italic">
            An environmental crisis which continues to grow
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link to="/problem" className="bg-nature-green text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-teal-700 transition-all shadow-xl hover:-translate-y-1">
              EXPLORE THE PROBLEM
            </Link>
            <Link to="/action" className="bg-white text-nature-green px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-1">
              TAKE ACTION
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <ArrowRight className="w-8 h-8 text-white rotate-90" />
        </div>
      </section>

      {/* Introduction */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <span className="text-nature-green font-black uppercase tracking-[0.3em] text-sm mb-4 block">The Situation</span>
          <h2 className="text-5xl font-bold mb-10 text-gray-900 leading-tight serif">Our Mission for a Cleaner Future</h2>
          <div className="space-y-8 text-xl text-gray-600 leading-relaxed font-light">
            <p>
              Plastic Pollution is a major problem that India, a third-world country, faces due to its population
              and how people continue to live. From roads and rivers to oceans, plastic pollution has impacted
              public health, ecosystems and the quality of living for over a billion people living in India.
            </p>
            <p>
              Due to the high population of 1.4 billion and its fast growth, single-use plastics, and too much waste
              to manage, plastic pollution worsens the livelihood of the country.
            </p>
            <div className="pt-8 max-w-md mx-auto">
              <PopulationCounter />
            </div>
          </div>
          
          <div className="mt-20 p-10 bg-nature-green text-white rounded-2xl shadow-xl max-w-3xl mx-auto">
            <p className="italic text-xl font-medium leading-relaxed">
              "This website aims to raise awareness of the plastic pollution problem India faces, highlighting the main causes and encouraging the audience to help."
            </p>
            <div className="mt-6 w-16 h-1 bg-yellow-500 mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Goal & Personal Connection */}
      <section className="py-32 bg-gray-50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-nature-green/5 -skew-x-12 transform translate-x-1/2"></div>
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6 serif">Why This Matters To Me</h2>
            <div className="w-24 h-1.5 bg-nature-green mx-auto rounded-full"></div>
          </div>
          <div className="bg-white p-16 shadow-2xl rounded-[3rem] relative border border-gray-100">
            <span className="text-[12rem] leading-none text-nature-green/5 absolute -top-10 left-10 serif pointer-events-none italic">"</span>
            <p className="text-2xl text-gray-700 leading-relaxed relative z-10 italic font-light">
              This issue is particularly important to me as I have seen the first-hand effects of pollution
              during my visits to India on holiday. Compared to the Netherlands and the U.S.A., where I
              live/lived, the majority of India is seen to have visible plastic waste on the streets almost
              everywhere. These experiences have motivated me to take initiative and create a product to
              spread awareness to people and prevent this from happening around the world.
            </p>
            <div className="mt-12 flex items-center justify-end space-x-4">
              <div className="w-12 h-px bg-nature-green"></div>
              <span className="font-bold text-nature-green uppercase tracking-widest text-sm">Vision for Change</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

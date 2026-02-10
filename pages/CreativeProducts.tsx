
import React from 'react';
import { Palette, Sparkles, Recycle } from 'lucide-react';

const CreativeProducts: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className="bg-stone-50 py-24 border-b">
        <div className="container mx-auto px-6 text-center">
          <Palette className="w-16 h-16 text-nature-green mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-4">My Creative Products</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Exploring how art and design can repurpose waste into functional, beautiful items.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group relative">
                <div className="aspect-square bg-gray-200 rounded-2xl overflow-hidden mb-6">
                  <img src={`https://picsum.photos/id/${i+40}/600/600`} alt="Creative Product" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
                </div>
                <div className="flex items-center space-x-2 text-nature-green mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Innovation {i}</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Upcycled Product Prototype</h3>
                <p className="text-gray-600">This creative product represents the transition from waste to wealth, showcasing the possibilities of circular economy.</p>
              </div>
            ))}
          </div>
          
          <div className="mt-24 bg-nature-green rounded-3xl p-12 text-white flex flex-col md:flex-row items-center justify-between">
            <div className="max-w-xl mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-4">Interested in collaboration?</h2>
              <p className="text-lg opacity-80">I am constantly looking for new ways to turn plastic waste into art and functional products. Join the journey towards a sustainable future.</p>
            </div>
            <button className="bg-white text-nature-green px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all flex items-center">
              <Recycle className="mr-2 w-5 h-5" /> START A PROJECT
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CreativeProducts;

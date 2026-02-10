
import React from 'react';
import { HeartPulse, Users, CloudRain, AlertTriangle } from 'lucide-react';

const Impacts: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className="bg-zinc-100 py-24 border-b">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h1 className="text-5xl font-bold mb-6">Impacts of Plastic Waste</h1>
          <p className="text-xl text-gray-600">The human and environmental cost of unchecked pollution.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Health Impact */}
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <HeartPulse className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-4xl font-bold serif">Health Risks</h2>
              </div>
              
              <div className="prose prose-lg text-gray-700 leading-relaxed">
                <p>
                  The pollution of plastics poses many health risks, especially considering the densely populated
                  areas in India. In many areas and communities, people burn plastic when there is a lack of
                  disposal systems. 
                </p>
                <div className="bg-orange-50 border-l-4 border-orange-500 p-6 my-8">
                  <h4 className="font-bold text-orange-900 mb-2">Burning Plastic: A Toxic Cycle</h4>
                  <p className="text-orange-800">
                    Burning plastic is very bad as it releases toxic chemicals such as dioxins and
                    furans, which can lead to breathing problems, headaches and skin problems due to exposure to
                    the chemicals.
                  </p>
                </div>
                <p>
                  Microplastics are commonly found in drinking water and food, and when people
                  consume the tiny plastics, it can impact their health and build up over time inside the body as
                  they are hard to digest.
                </p>
              </div>

              <div className="relative group overflow-hidden rounded-xl">
                <img src="https://picsum.photos/id/133/800/500" alt="Burning Plastic" className="w-full transform transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <p className="absolute bottom-4 left-4 text-white text-xs opacity-75">Impact of open plastic burning in rural communities.</p>
              </div>
            </div>

            {/* Social Impact */}
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-4xl font-bold serif">Social Consequences</h2>
              </div>

              <div className="prose prose-lg text-gray-700 leading-relaxed">
                <p>
                  Plastic pollution has significant social consequences which impact how people in India live
                  their day-to-day lives. Large amounts of plastic waste seen on streets and in public spaces
                  reduce the quality of life, creating a less safe environment. 
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                    <CloudRain className="w-10 h-10 text-blue-500 mb-4" />
                    <h4 className="font-bold mb-2">Monsoon & Drainage</h4>
                    <p className="text-sm">Drainage systems are blocked by waste, causing damage to homes during the June-Sept monsoon season.</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                    <AlertTriangle className="w-10 h-10 text-yellow-500 mb-4" />
                    <h4 className="font-bold mb-2">Inequality Gap</h4>
                    <p className="text-sm">Low-income neighborhoods near landfills face higher exposure to pollution and health risks.</p>
                  </div>
                </div>

                <p>
                  This is an inequality, as poorer communities face more exposure to pollution and health
                  risks. The quality of life is severely impacted for those living in close proximity to unmanaged waste disposal sites.
                </p>
              </div>

              <div className="relative group overflow-hidden rounded-xl">
                <img src="https://picsum.photos/id/115/800/500" alt="Drainage Blockage" className="w-full transform transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <p className="absolute bottom-4 left-4 text-white text-xs opacity-75">Plastic waste blocking essential drainage infrastructure.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impacts;

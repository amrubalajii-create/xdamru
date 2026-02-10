
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const TheProblem: React.FC = () => {
  const data = [
    { name: 'Total Waste', value: 9.3, unit: 'M tonnes' },
    { name: 'Recycled', value: 0.744, unit: 'M tonnes' }, // 8% of 9.3
  ];

  const COLORS = ['#e5e7eb', '#005a5a'];

  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="bg-nature-green py-20 text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">The Problem</h1>
          <p className="text-xl opacity-80">Understanding the scale of the plastic crisis in India</p>
        </div>
      </section>

      {/* Content - Page 2 */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start mb-24">
            <div>
              <h2 className="text-3xl font-bold mb-6">What is Plastic Waste?</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Plastic waste occurs when plastic material that has been used is thrown out. Plastics are
                non-biodegradable, which means that they cannot break down and take hundreds of years to
                break down; they will be in the environment for a long period of time. 
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mt-4">
                This causes pollution to occur as the used plastic will remain which affects bodies of water with animals, as the marine
                life has high chances to get harmed, it affects people as they can ingest microplastics, which
                harms the human body over time.
              </p>
            </div>
            <div className="space-y-4">
              <img src="https://picsum.photos/id/119/800/600" alt="Plastic Heap" className="rounded shadow-lg" />
              <p className="text-xs text-gray-400 italic">Source: downtoearth.org.in - Life of plastic in India</p>
            </div>
          </div>

          <hr className="my-24 border-gray-100" />

          {/* Page 3 Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 h-[400px] bg-gray-50 p-8 rounded-xl border border-gray-100">
              <h3 className="text-center font-bold mb-8 text-gray-500 uppercase tracking-widest text-sm">Recycling Reality (Million Tonnes)</h3>
              <ResponsiveContainer width="100%" height="80%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value">
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <p className="text-center text-sm font-bold text-nature-green mt-4">Only 8% is recycled</p>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold mb-6">Why is it a major issue in India?</h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  India is the biggest plastic polluter in the world. India pollutes over 9.3 million tonnes of micro
                  and macroplastics per year. This is due to the high population of over 1.4 billion, and there is a
                  high demand for single-use plastics such as food packets and bottles, which continues to grow
                  every day.
                </p>
                <p>
                  However, India’s waste management has not grown at the same rate as its pollution;
                  only 8% out of 9.3 million tonnes of plastics are recycled while the remainder is dumped in the
                  landfills, kept in the environment and even burned.
                </p>
                <p>
                  Large amounts of plastic end up in the rivers and lakes, such as the Ganges and Yamuna. This pollution will slowly reach the ocean, which
                  harms marine life. Due to the overcrowding and need for single-use plastics, plastic pollution
                  has become a problem for the environment, people's health, and social problems across India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Causes - Page 4/5 */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">The Main Causes of Plastic Pollution</h2>
            <div className="w-24 h-1 bg-nature-green mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Single Use Plastics */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
              <img src="https://picsum.photos/id/160/600/400" alt="Single use plastic" className="w-full h-64 object-cover" />
              <div className="p-10">
                <h3 className="text-2xl font-bold mb-4 text-nature-green">Single Use Plastics</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Single-use plastics are one of the main factors leading to plastic pollution, specifically in India. Some examples are wrappers, water and soda bottles, plastic bags, and one-time use cutlery. 
                </p>
                <p className="text-gray-600 leading-relaxed">
                  These products are very cheap to manufacture making them convenient to use in such a busy country. Even though they are used for short periods of time, they remain in the environment for hundreds of years.
                </p>
              </div>
            </div>

            {/* Poor Waste Management */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
              <img src="https://picsum.photos/id/162/600/400" alt="Waste bins" className="w-full h-64 object-cover" />
              <div className="p-10">
                <h3 className="text-2xl font-bold mb-4 text-nature-green">Poor Waste Management</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  In the Netherlands, there are 3 bins, one for garbage, one for cardboard and one for greens. In India, the total opposite happens; all the waste is disposed of in one singular bin and then thrown out.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  When waste is disposed of like this, everything gets gathered, making it difficult for workers to separate. People are just used to that type of lifestyle... with the mindset that the country is already polluted instead of having the mindset that we need to stop the pollution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TheProblem;

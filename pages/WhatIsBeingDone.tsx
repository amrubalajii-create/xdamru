
import React from 'react';
import { Building2, Heart, CheckCircle2 } from 'lucide-react';
import ImageSlider from '../components/ImageSlider';

const WhatIsBeingDone: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className="bg-nature-green py-24 text-white">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h1 className="text-5xl font-bold mb-8">What is Being Done</h1>
          <p className="text-xl opacity-90 leading-relaxed">
            From policy shifts to community grassroots movements, India is fighting back against the plastic tide.
          </p>
        </div>
      </section>

      {/* Government Actions - Page 7 */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-2/3 space-y-8">
              <div className="flex items-center space-x-3 text-nature-green">
                <Building2 className="w-8 h-8" />
                <h2 className="text-4xl font-bold serif">Government Actions</h2>
              </div>
              <div className="prose prose-lg text-gray-700 leading-relaxed">
                <p>
                  Even though there is too much plastic waste to manage, taking initiative will not significantly
                  impact the pollution, but it can help raise awareness to stop further plastic pollution. The
                  government in India has introduced several policies to help tackle this problem. 
                </p>
                <div className="bg-gray-50 border p-8 rounded-2xl my-8">
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <CheckCircle2 className="w-6 h-6 mr-2 text-nature-green" /> Swachh Bharat Abhiyan
                  </h3>
                  <p className="mb-4">
                    The Swachh Bharat Abhiyan, which means "Clean India Mission", is a government programme which started in 2014, encouraging proper waste management and sanitation across the country.
                  </p>
                  <p>
                    The Indian government also enforces the Extended Producer Responsibility (EPR), which requires companies to take responsibility for the recycling of the plastic they produce.
                  </p>
                </div>
                <p>
                  Many states in India are trying to stop the manufacturing of some single-use plastics, such as bags and straws, to slowly solve the problem. Movements like this are impactful in bringing solutions to this major problem.
                </p>
              </div>
            </div>
            <div className="lg:w-1/3 flex flex-col gap-6">
              <div className="bg-white p-4 shadow-xl border border-gray-100 rounded-lg">
                <img src="https://images.unsplash.com/photo-1618477462146-050d2767eac4?q=80&w=800&auto=format&fit=crop" alt="Swachh Bharat" className="w-full h-auto mb-4 rounded" />
                <p className="text-sm font-bold text-center">Clean India Mission (Swachh Bharat)</p>
              </div>
              <div className="bg-nature-green text-white p-6 rounded-lg text-center">
                <p className="text-3xl font-bold mb-2">EPR</p>
                <p className="text-xs uppercase tracking-widest font-bold">Extended Producer Responsibility</p>
                <p className="text-sm mt-4 opacity-75 italic">Holding corporations accountable for the plastic lifecycle.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NGO/Community - Page 8 */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-start">
            <div className="lg:w-2/3 space-y-8">
              <div className="flex items-center space-x-3 text-rose-600">
                <Heart className="w-8 h-8" />
                <h2 className="text-4xl font-bold serif">NGO & Community Initiatives</h2>
              </div>
              <div className="prose prose-lg text-gray-700 leading-relaxed">
                <p>
                  Non-government organisations, or known commonly as NGOs and community groups, are
                  working hard to reduce plastic pollution. Organisations such as Goonj and Lets do it India run
                  recycling programmes and public campaigns to raise awareness of this problem, spreading like
                  wildfire. 
                </p>
                <p>
                  These types of initiatives educate the youth to prevent this from happening in the
                  future and help clean up the present. Many NGOs work with waste cleaners, providing training
                  and resources to improve recycling.
                </p>
                <p className="bg-white p-4 border rounded-lg text-sm italic text-gray-500">
                  Despite all the efforts these organisations put in, participation is limited to mostly urban areas, and rural areas still continue to struggle.
                </p>
              </div>
            </div>
            <div className="lg:w-1/3">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                <img src="https://images.unsplash.com/photo-1591336397448-738927489810?q=80&w=800&auto=format&fit=crop" alt="Let's Do It India" className="w-full rounded mb-6 grayscale hover:grayscale-0 transition-all duration-500" />
                <h4 className="font-bold text-xl mb-2">Let's Do It! India</h4>
                <p className="text-sm text-gray-500 mb-6 italic">Spreading the recycling message across urban sectors.</p>
                <a 
                  href="https://www.letsdoitindia.org/" 
                  className="inline-block bg-zinc-900 text-white px-6 py-2 rounded-full font-bold text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VISIT WEBSITE
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Visual - Interactive Slider */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4 serif">The Power of Community Action</h2>
          <p className="text-gray-500 mb-12 max-w-2xl mx-auto">Slide to see the transformation of local areas before and after community-led cleanup initiatives.</p>
          
          <div className="max-w-4xl mx-auto mb-8">
            <ImageSlider 
              beforeImage="https://images.unsplash.com/photo-1618477462146-050d2767eac4?q=80&w=1200&auto=format&fit=crop"
              afterImage="https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?q=80&w=1200&auto=format&fit=crop"
              beforeLabel="POLLUTED"
              afterLabel="RESTORED"
            />
          </div>
          <p className="text-sm text-gray-400 italic">Example of site restoration in Delhi urban sectors</p>
        </div>
      </section>
    </div>
  );
};

export default WhatIsBeingDone;

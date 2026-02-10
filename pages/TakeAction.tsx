
import React from 'react';
import { Target, UserCircle2, Megaphone, CheckCircle, HandHeart } from 'lucide-react';

const TakeAction: React.FC = () => {
  const actions = [
    "Reduce the use of single use plastics",
    "Reuse plastic items whenever if possible",
    "Sort waste into different bins to improve recycling",
    "Support local plastic waste organisations",
    "Raise awareness to family and friends and continue the cycle"
  ];

  return (
    <div className="pt-24 min-h-screen">
      <section className="bg-zinc-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://picsum.photos/id/102/1920/600" alt="Action background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
          <h1 className="text-6xl font-bold mb-6">Take Action</h1>
          <p className="text-2xl text-gray-300 font-light leading-relaxed">
            Plastic pollution is a problem that requires many individuals, governments and societies to help solve.
          </p>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-nature-green mb-6">
                <UserCircle2 className="w-10 h-10" />
                <h2 className="text-3xl font-bold">Individual Responsibility</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Single-use plastics such as bags, bottles and food packaging are used for short periods of time
                and remain in the environment for hundreds of years after used for one time. 
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Choosing reusable alternatives, such as tote bags or metal bottles, can lower the demand for single-use plastics.
                Small changes can create a big impact for the future. If individuals do not take action, the problem will only grow worse.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-teal-600 mb-6">
                <Megaphone className="w-10 h-10" />
                <h2 className="text-3xl font-bold">Community Awareness</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Bigger communities will help spread a bigger range of awareness, which influences how much
                plastic is being reduced daily. Schools and local organisations can lead awareness campaigns to
                help the current generation make life easier for the future. 
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                It can help the youth know what is normal and what is abnormal. When these small actions are adopted, they can significantly reduce plastic waste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100">
            <h2 className="text-4xl font-bold mb-10 text-center serif">Actions You Can Start Today</h2>
            <div className="space-y-6">
              {actions.map((action, idx) => (
                <div key={idx} className="flex items-start space-x-6 p-6 hover:bg-gray-50 rounded-xl transition-colors border-b border-gray-50 last:border-0">
                  <CheckCircle className="w-8 h-8 text-nature-green shrink-0" />
                  <p className="text-xl font-medium text-gray-800">{action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* For the Long Term */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="inline-block p-4 bg-teal-50 rounded-full mb-8">
            <Target className="w-12 h-12 text-nature-green" />
          </div>
          <h2 className="text-4xl font-bold mb-6">For the long term:</h2>
          <p className="text-xl text-gray-600 leading-relaxed italic max-w-3xl mx-auto">
            "Consistent actions from people encourage businesses to do more sustainable practices over
            time. This can lead to reduced plastic production as businesses are one of the leading causes of
            this problem."
          </p>
        </div>
      </section>

      {/* How can you help / Donate - Page 10 */}
      <section id="how-to-help" className="py-24 bg-nature-green text-white scroll-mt-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-bold flex items-center">
                <HandHeart className="mr-4 w-12 h-12" /> How can you help?
              </h2>
              <p className="text-xl opacity-90 leading-relaxed">
                You can donate to organisations that are trying to act upon this problem, but need the funding
                to do so. This helps to clean up the streets and bodies of water where tonnes of plastic are
                dumped daily. 
              </p>
              <p className="text-2xl font-bold serif italic">Act now or never.</p>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <a 
                href="https://theoceancleanup.com/donate/" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-nature-green p-8 rounded-2xl flex flex-col items-center justify-center hover:bg-gray-100 transition-all text-center group"
              >
                <img src="https://picsum.photos/id/11/100/100" className="w-20 h-20 rounded-full mb-4 group-hover:scale-110 transition-transform" alt="The Ocean Cleanup" />
                <span className="text-2xl font-bold">The Ocean Cleanup</span>
                <span className="text-sm mt-2 opacity-75">Clean the world's oceans</span>
              </a>
              <a 
                href="https://www.plasticsforchange.org/donate" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-zinc-900 text-white p-8 rounded-2xl flex flex-col items-center justify-center hover:bg-black transition-all text-center group"
              >
                <img src="https://picsum.photos/id/162/100/100" className="w-20 h-20 rounded-full mb-4 group-hover:scale-110 transition-transform" alt="Plastics for Change" />
                <span className="text-2xl font-bold">Plastics for Change</span>
                <span className="text-sm mt-2 opacity-75">Ethical recycling in India</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TakeAction;

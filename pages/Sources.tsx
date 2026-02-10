
import React from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';

const Sources: React.FC = () => {
  const sources = [
    "https://www.undrr.org/understanding-disaster-risk/terminology/hips/tl0505",
    "https://www.csiro.au/en/news/all/articles/2023/december/circular-economy-roadmap-india",
    "https://environment.ec.europa.eu/topics/plastics/single-use-plastics_en",
    "https://www.statiegeldnederland.nl/",
    "https://www.no-burn.org/plastics-and-health/#:~:text=Over%2012%25%20of%20plastic%20is,bringing%20incinerator%20fumes%20with%20it.",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC10151227/#:~:text=The%20most%20abundant%20type%20of%20microplastics%20detected,Mitochondrial%20damage%20*%20Chronic%20obstructive%20pulmonary%20disease",
    "https://www.youtube.com/watch?v=Jq_awte-90Q",
    "https://timesofindia.indiatimes.com/city/kolkata/plastic-waste-adds-to-drainage-struggle/articleshow/124077393.cms",
    "https://ukhi.com/single-use-plastic-ban-in-india-2025-update/#:~:text=As%20of%20July%202025%2C%20only%20plastic%20bags,packets)%20*%20Plastic%20banners%20under%20100%20microns",
    "https://www.pmindia.gov.in/en/major_initiatives/swachh-bharat-abhiyan/",
    "https://eprplastic.cpcb.gov.in/",
    "https://www.letsdoitindia.org/",
    "https://www.renewablematter.eu/en/plastic-56-companies-responsible-for-half-of-the-worlds-plastic-pollution#:~:text=Plastic%20pollution%20is%20one%20of,Philip%20Morris%20International%20%20(2%25)."
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-4 mb-10 text-nature-green">
              <BookOpen className="w-10 h-10" />
              <h1 className="text-4xl font-bold serif">Sources & References</h1>
            </div>
            
            <p className="text-lg text-gray-600 mb-12">
              Our information is grounded in research from international agencies, news outlets, and government initiatives. Explore the links below to dive deeper into the plastic waste crisis.
            </p>

            <div className="space-y-4">
              {sources.map((url, idx) => (
                <a 
                  key={idx} 
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-6 bg-gray-50 hover:bg-nature-green hover:text-white rounded-xl transition-all duration-300 border border-gray-100"
                >
                  <span className="text-sm md:text-base font-medium truncate max-w-[80%] opacity-80 group-hover:opacity-100">
                    {url}
                  </span>
                  <ExternalLink className="w-5 h-5 shrink-0 opacity-40 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sources;

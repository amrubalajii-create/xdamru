
import React, { useState, useEffect } from 'react';

const PopulationCounter: React.FC = () => {
  // Estimated base population based on doc: 1.4 billion
  // Current real-time estimate approx 1.44b (as of 2024/2025)
  // Growth rate approx 1 person every ~2 seconds
  const [population, setPopulation] = useState(1441719852);

  useEffect(() => {
    const interval = setInterval(() => {
      setPopulation(prev => prev + 1);
    }, 2100); // Approximate birth/death net growth rate
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-nature-green text-white p-6 rounded-lg shadow-inner text-center border-l-4 border-yellow-500">
      <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Live Indian Population Count</h3>
      <div className="text-4xl md:text-5xl font-mono font-bold">
        {population.toLocaleString()}
      </div>
      <p className="mt-2 text-xs opacity-75 italic text-gray-200">
        Estimated real-time growth impacting waste management infrastructure.
      </p>
    </div>
  );
};

export default PopulationCounter;

import React from "react";
import './wave.css'; // wave animation styles

const PredictionPreview = () => {
  // Example prediction: 4.2m out of 10m
  const predictedLevel = 4.2;
  const maxLevel = 10;
  const fillPercent = (predictedLevel / maxLevel) * 100;

  return (
    <aside className="relative">
      <div className="p-6 rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-sky-100 flex items-center justify-center text-3xl">
            🐠
          </div>
          <div>
            <h3 className="text-xl font-bold">Prediction preview</h3>
            <p className="text-sm text-slate-500">
              Groundwater level visualized with waves.
            </p>
          </div>
        </div>

        {/* Water Tank */}
        <div className="mt-6 flex flex-col items-center">
          <div className="relative w-40 h-64 border-4 border-sky-400 rounded-b-2xl overflow-hidden bg-sky-50">
            {/* Rising Water */}
            <div
              className="absolute bottom-0 left-0 w-full transition-all duration-1000 ease-out"
              style={{ height: `${fillPercent}%` }}
            >
              <div className="wave"></div>
            </div>
          </div>

          {/* Level Info */}
          <div className="mt-4 text-center">
            <div className="text-xs text-slate-500">Predicted Level</div>
            <div className="text-2xl font-bold">{predictedLevel} m</div>
            <div className="text-green-600 font-semibold">Stable ✅</div>
          </div>
        </div>
      </div>

      {/* Floating Sticker */}
      <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-amber-100/80 flex items-center justify-center text-xl shadow-lg">
        💧🌱
      </div>
    </aside>
  );
};

export default PredictionPreview;

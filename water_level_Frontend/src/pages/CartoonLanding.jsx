import React from "react";

// CartoonLanding.jsx
// Updated form fields according to dataset inputs (District, Location, Rainfall, Aquifer Type, Geological Zone, Previous Month's Level)

export default function CartoonLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-indigo-50 p-6 lg:p-12 font-sans">
      <header className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-white shadow-2xl flex items-center justify-center text-2xl">💧</div>
          <div>
            <h1 className="text-2xl font-extrabold">AquaSense</h1>
            <p className="text-xs text-slate-600">Groundwater prediction — made friendly</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-4 items-center">
          <button className="px-4 py-2 rounded-full bg-white shadow hover:scale-105 transition">Docs</button>
          <button className="px-4 py-2 rounded-full bg-indigo-600 text-white shadow hover:scale-105 transition">Try Demo</button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left: explanation + form */}
        <section className="p-6 rounded-2xl bg-white shadow-xl">
          <h2 className="text-3xl font-bold mb-2">Predict groundwater level — quick & cute</h2>
          <p className="text-slate-600 mb-6">Enter site data and get an easy-to-understand prediction with visual hints and friendly illustrations.</p>

          <form className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col sm:col-span-2">
              <span className="text-xs text-slate-500">District</span>
              <select className="mt-1 p-3 rounded-lg border border-slate-200">
                <option value="">Select District</option>
                <option>Ludhiana</option>
                <option>Patiala</option>
                <option>Amritsar</option>
                <option>Jalandhar</option>
              </select>
            </label>

            <label className="flex flex-col sm:col-span-2">
              <span className="text-xs text-slate-500">Location</span>
              <select className="mt-1 p-3 rounded-lg border border-slate-200">
                <option value="">Select Location</option>
                <option>Location A</option>
                <option>Location B</option>
                <option>Location C</option>
              </select>
            </label>

            <label className="flex flex-col">
              <span className="text-xs text-slate-500">Annual Rainfall (mm)</span>
              <input className="mt-1 p-3 rounded-lg border border-slate-200" type="number" placeholder="e.g. 900" />
            </label>

            <label className="flex flex-col">
              <span className="text-xs text-slate-500">Aquifer Type</span>
              <select className="mt-1 p-3 rounded-lg border border-slate-200">
                <option value="">Select Type</option>
                <option>Unconfined</option>
                <option>Confined / Semi-Confined</option>
              </select>
            </label>

            <label className="flex flex-col sm:col-span-2">
              <span className="text-xs text-slate-500">Geological Zone</span>
              <select className="mt-1 p-3 rounded-lg border border-slate-200">
                <option value="">Select Zone</option>
                <option>Central_Alluvial_Plains</option>
                <option>Southwestern_Semi-Arid</option>
                <option>Kandi_Belt/Foothills</option>
              </select>
            </label>

            <label className="flex flex-col sm:col-span-2">
              <span className="text-xs text-slate-500">Previous Month's Groundwater Level (m)</span>
              <input className="mt-1 p-3 rounded-lg border border-slate-200" type="number" placeholder="e.g. 5.4" />
            </label>

            <div className="sm:col-span-2 flex gap-3 mt-2">
              <button type="button" className="flex-1 py-3 rounded-xl bg-emerald-400 text-white font-bold shadow hover:brightness-105 transition">Predict</button>
              <button type="button" className="flex-1 py-3 rounded-xl bg-white border border-slate-200 shadow">Reset</button>
            </div>
          </form>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-indigo-50 rounded-lg text-center">
              <div className="text-sm font-bold">Chance</div>
              <div className="text-2xl">72%</div>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg text-center">
              <div className="text-sm font-bold">Depth</div>
              <div className="text-2xl">4.2 m</div>
            </div>
            <div className="p-3 bg-rose-50 rounded-lg text-center">
              <div className="text-sm font-bold">Confidence</div>
              <div className="text-2xl">High</div>
            </div>
          </div>
        </section>

        {/* Right: Cartoon illustration + result card */}
        <aside className="relative">
          <div className="p-6 rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-sky-100 flex items-center justify-center text-3xl">🐠</div>
              <div>
                <h3 className="text-xl font-bold">Prediction preview</h3>
                <p className="text-sm text-slate-500">A friendly summary of predicted groundwater level for your site.</p>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-b from-sky-50 to-white rounded-xl p-4">
              <div className="w-full h-40 rounded-lg bg-[url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=somehash')] bg-cover bg-center filter contrast-95 opacity-95"></div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Predicted level</div>
                  <div className="text-2xl font-bold">4.2 m</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Status</div>
                  <div className="text-green-600 font-semibold">Stable</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs text-slate-500">Advice</div>
                <div className="text-sm">Water level is within expected range — consider monitoring monthly.</div>
              </div>
            </div>
          </div>

          {/* Playful floating stickers */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-amber-100/80 flex items-center justify-center text-xl shadow-lg">💧🌱</div>
        </aside>
      </main>

      <footer className="max-w-6xl mx-auto mt-12 text-center text-slate-500">Made with ♥ for hackathons • Swap illustrations from unDraw/Storyset/OpenPeeps</footer>
    </div>
  );
}

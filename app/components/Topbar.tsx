"use client";

export default function Topbar() {
  const today = new Date().toLocaleDateString("en-GB");

  return (
    <header className="h-20 bg-slate-900 border-b border-slate-800 px-8 flex items-center justify-between">

      <div>
        <h2 className="text-2xl font-bold text-white">
          Wings AI ERP
        </h2>

        <p className="text-sm text-gray-400">
          {today}
        </p>
      </div>

      <div className="flex items-center gap-4">

        <button className="w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700">
          🔔
        </button>

        <button className="w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700">
          💬
        </button>

        <button className="w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700">
          🌙
        </button>

        <div className="flex items-center gap-3 bg-slate-800 rounded-xl px-4 py-2">

          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
            HS
          </div>

          <div>
            <p className="font-semibold">
              Hassan Seif
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}
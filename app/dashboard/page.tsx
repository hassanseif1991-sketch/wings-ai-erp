import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-slate-950 text-white">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Topbar />

        <main className="flex-1 p-8 overflow-auto">

          <h1 className="text-3xl font-bold mb-8">
            Dashboard
          </h1>

          <div className="grid grid-cols-4 gap-6">

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <p className="text-gray-400">Vehicles</p>
              <h2 className="text-4xl font-bold mt-4">150</h2>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <p className="text-gray-400">Drivers</p>
              <h2 className="text-4xl font-bold mt-4">230</h2>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <p className="text-gray-400">Orders</p>
              <h2 className="text-4xl font-bold mt-4">1245</h2>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <p className="text-gray-400">Revenue</p>
              <h2 className="text-4xl font-bold mt-4">
                EGP 485K
              </h2>
            </div>

          </div>

        </main>

      </div>

    </div>
  );
}
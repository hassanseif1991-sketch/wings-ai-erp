"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Fleet() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex h-screen bg-slate-950 text-white">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Topbar />

        <main className="flex-1 p-8 overflow-auto">

          <div className="flex justify-between items-center mb-8">

            <div>
              <h1 className="text-3xl font-bold">
                Fleet Management
              </h1>

              <p className="text-gray-400 mt-2">
                Manage company vehicles
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-semibold"
            >
              + Add Vehicle
            </button>

          </div>

          <input
            placeholder="Search vehicle..."
            className="w-full mb-6 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 outline-none"
          />

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">

            <table className="w-full">

              <thead className="bg-slate-800">

                <tr>

                  <th className="text-left p-4">Plate</th>
                  <th className="text-left p-4">Vehicle</th>
                  <th className="text-left p-4">Driver</th>
                  <th className="text-left p-4">Project</th>
                  <th className="text-left p-4">Status</th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-t border-slate-800">

                  <td className="p-4">ق ب ج 1234</td>
                  <td>Jumbo</td>
                  <td>Ahmed Mohamed</td>
                  <td>Coca-Cola</td>
                  <td className="text-green-400">
                    Available
                  </td>

                </tr>

                <tr className="border-t border-slate-800">

                  <td className="p-4">ر س د 5678</td>
                  <td>Pickup</td>
                  <td>Mahmoud Ali</td>
                  <td>Carrefour</td>
                  <td className="text-yellow-400">
                    On Delivery
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

          {showModal && (

            <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

              <div className="bg-slate-900 border border-slate-800 rounded-2xl w-[600px] p-8">

                <h2 className="text-2xl font-bold mb-6">
                  Add Vehicle
                </h2>

                <div className="grid grid-cols-2 gap-4">

                  <input className="bg-slate-800 rounded-lg p-3" placeholder="Plate Number" />

                  <input className="bg-slate-800 rounded-lg p-3" placeholder="Vehicle Type" />

                  <input className="bg-slate-800 rounded-lg p-3" placeholder="Driver" />

                  <input className="bg-slate-800 rounded-lg p-3" placeholder="Project" />

                </div>

                <div className="flex justify-end gap-3 mt-8">

                  <button
                    onClick={() => setShowModal(false)}
                    className="bg-gray-700 px-5 py-2 rounded-lg"
                  >
                    Cancel
                  </button>

                  <button className="bg-blue-600 px-5 py-2 rounded-lg">
                    Save Vehicle
                  </button>

                </div>

              </div>

            </div>

          )}

        </main>

      </div>

    </div>
  );
}
"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export default function AddCompanyModal({
  open,
  onClose,
  onSuccess,
}: Props) {
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function handleSave() {
    if (!companyName) return alert("Company name required");

    setLoading(true);

    const { error } = await supabase.from("companies").insert({
      company_name: companyName,
      contact_person: contactPerson,
      phone,
      email,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setCompanyName("");
    setContactPerson("");
    setPhone("");
    setEmail("");

    onSuccess();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-white w-[420px] p-6 rounded-xl">

        <h2 className="text-xl font-bold mb-4">
          Add Company
        </h2>

        <input
          className="w-full border p-2 mb-3 text-black"
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        <input
          className="w-full border p-2 mb-3 text-black"
          placeholder="Contact Person"
          value={contactPerson}
          onChange={(e) => setContactPerson(e.target.value)}
        />

        <input
          className="w-full border p-2 mb-3 text-black"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          className="w-full border p-2 mb-4 text-black"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-400 text-white p-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={loading}
            className="flex-1 bg-blue-600 text-white p-2 rounded"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>

      </div>
    </div>
  );
}
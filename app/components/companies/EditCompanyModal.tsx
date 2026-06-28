"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Company = {
  id: string;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
};

type Props = {
  open: boolean;
  company: Company | null;
  onClose: () => void;
  onSuccess: () => void;
};

export default function EditCompanyModal({
  open,
  company,
  onClose,
  onSuccess,
}: Props) {
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (company) {
      setCompanyName(company.company_name);
      setContactPerson(company.contact_person);
      setPhone(company.phone);
      setEmail(company.email);
    }
  }, [company]);

  if (!open || !company) return null;

  async function handleSave() {
    setLoading(true);

    const { error } = await supabase
      .from("companies")
      .update({
        company_name: companyName,
        contact_person: contactPerson,
        phone,
        email,
      })
      .eq("id", company.id);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    onSuccess();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

      <div className="bg-slate-900 rounded-xl p-6 w-[500px]">

        <h2 className="text-2xl font-bold mb-6 text-white">
          Edit Company
        </h2>

        <input
          className="w-full mb-4 p-3 rounded bg-slate-800 text-white"
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        <input
          className="w-full mb-4 p-3 rounded bg-slate-800 text-white"
          placeholder="Contact Person"
          value={contactPerson}
          onChange={(e) => setContactPerson(e.target.value)}
        />

        <input
          className="w-full mb-4 p-3 rounded bg-slate-800 text-white"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          className="w-full mb-6 p-3 rounded bg-slate-800 text-white"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-600 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={loading}
            className="px-5 py-2 bg-blue-600 rounded"
          >
            {loading ? "Saving..." : "Save"}
          </button>

        </div>

      </div>

    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

import CompanyTable from "../components/companies/CompanyTable";
import AddCompanyModal from "../components/companies/AddCompanyModal";
import EditCompanyModal from "../components/companies/EditCompanyModal";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<any[]>([]);

  const [open, setOpen] = useState(false);

  const [editOpen, setEditOpen] = useState(false);

  const [selectedCompany, setSelectedCompany] = useState<any>(null);

  async function loadCompanies() {
    const { data } = await supabase
      .from("companies")
      .select("*")
      .order("created_at", { ascending: false });

    setCompanies(data || []);
  }

  useEffect(() => {
    loadCompanies();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this company?")) return;

    const { error } = await supabase
      .from("companies")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadCompanies();
  }

  function handleEdit(company: any) {
    setSelectedCompany(company);
    setEditOpen(true);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold">
            Companies
          </h1>

          <p className="text-gray-400 mt-2">
            Manage all companies
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl"
        >
          + Add Company
        </button>

      </div>

      <CompanyTable
        companies={companies}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      <AddCompanyModal
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={() => {
          loadCompanies();
          setOpen(false);
        }}
      />

      <EditCompanyModal
        open={editOpen}
        company={selectedCompany}
        onClose={() => setEditOpen(false)}
        onSuccess={loadCompanies}
      />

    </main>
  );
}
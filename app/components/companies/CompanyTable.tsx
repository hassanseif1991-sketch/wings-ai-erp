type Company = {
  id: string;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  is_active: boolean;
};

type Props = {
  companies: Company[];
  onDelete: (id: string) => void;
  onEdit: (company: Company) => void;
};

export default function CompanyTable({
  companies,
  onDelete,
  onEdit,
}: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <table className="w-full text-white">
        <thead className="bg-slate-800">
          <tr>
            <th className="text-left p-4">Company</th>
            <th className="text-left p-4">Contact</th>
            <th className="text-left p-4">Phone</th>
            <th className="text-left p-4">Email</th>
            <th className="text-left p-4">Status</th>
            <th className="text-left p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {companies.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center py-10 text-gray-500">
                No Companies Found
              </td>
            </tr>
          ) : (
            companies.map((company) => (
              <tr
                key={company.id}
                className="border-t border-slate-800 hover:bg-slate-800/50"
              >
                <td className="p-4">{company.company_name}</td>
                <td className="p-4">{company.contact_person}</td>
                <td className="p-4">{company.phone}</td>
                <td className="p-4">{company.email}</td>

                <td className="p-4">
                  {company.is_active ? (
                    <span className="text-green-400">🟢 Active</span>
                  ) : (
                    <span className="text-red-400">🔴 Inactive</span>
                  )}
                </td>

                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => onEdit(company)}
                    className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(company.id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
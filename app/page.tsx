import { supabase } from "./lib/supabase";

export default async function Home() {
  const { data, error } = await supabase
    .from("companies")
    .select("*");

  return (
    <main style={{ padding: 30 }}>
      <h1>Wings AI ERP</h1>

      <h2>Companies</h2>

      <pre>{JSON.stringify(data, null, 2)}</pre>

      {error && (
        <pre style={{ color: "red" }}>
          {JSON.stringify(error, null, 2)}
        </pre>
      )}
    </main>
  );
}
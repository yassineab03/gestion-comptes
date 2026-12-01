import { useQuery } from "@apollo/client";
import { formatDate, formatMontant } from "../format";
import { GET_ALL_COMPTES } from "../graphql/queries";

export default function CompteList() {
  const { data, loading, error, refetch } = useQuery(GET_ALL_COMPTES);
  const comptes = data?.allComptes ?? [];

  return (
    <section aria-labelledby="liste-comptes">
      <h2 id="liste-comptes" className="mb-4 text-xl font-semibold">Liste des comptes</h2>
      {loading && <p role="status">Chargement des comptes…</p>}
      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4">
          <p role="alert">Impossible de charger les comptes. {error.message}</p>
          <button className="mt-3 rounded bg-slate-900 px-4 py-2 text-white" onClick={() => refetch().catch(() => {})}>
            Réessayer
          </button>
        </div>
      )}
      {!loading && !error && comptes.length === 0 && <p>Aucun compte enregistré.</p>}
      {!loading && !error && comptes.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="px-4 py-3">Compte</th>
                <th scope="col" className="px-4 py-3">Type</th>
                <th scope="col" className="px-4 py-3">Date de création</th>
                <th scope="col" className="px-4 py-3 text-right">Solde</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comptes.map(({ id, solde, dateCreation, type }) => (
                <tr key={id}>
                  <th scope="row" className="px-4 py-3 font-medium">{id}</th>
                  <td className="px-4 py-3">{type ?? "—"}</td>
                  <td className="px-4 py-3">{dateCreation ? formatDate.format(new Date(dateCreation)) : "—"}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{solde == null ? "—" : formatMontant.format(solde)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

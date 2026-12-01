import { useQuery } from "@apollo/client";
import { formatDate, formatMontant } from "../format";
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";
import { TypeTransaction } from "../graphql/types";

export default function TransactionList() {
  const { data, loading, error, refetch } = useQuery(GET_ALL_TRANSACTIONS);
  const transactions = data?.allTransactions ?? [];

  return (
    <section aria-labelledby="historique-transactions">
      <h2 id="historique-transactions" className="mb-4 text-xl font-semibold">Historique des transactions</h2>
      {loading && <p role="status">Chargement des transactions…</p>}
      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4">
          <p role="alert">Impossible de charger les transactions. {error.message}</p>
          <button className="mt-3 rounded bg-slate-900 px-4 py-2 text-white" onClick={() => refetch().catch(() => {})}>
            Réessayer
          </button>
        </div>
      )}
      {!loading && !error && transactions.length === 0 && <p>Aucune transaction enregistrée.</p>}
      {!loading && !error && transactions.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="px-4 py-3">Date</th>
                <th scope="col" className="px-4 py-3">Compte</th>
                <th scope="col" className="px-4 py-3">Opération</th>
                <th scope="col" className="px-4 py-3 text-right">Montant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map(({ id, date, compte, type, montant }) => {
                const depot = type === TypeTransaction.DEPOT;
                return (
                  <tr key={id}>
                    <td className="px-4 py-3">{formatDate.format(new Date(date))}</td>
                    <td className="px-4 py-3">{compte.id}</td>
                    <td className="px-4 py-3">{depot ? "Dépôt" : "Retrait"}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">
                      {formatMontant.format(depot ? montant : -montant)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

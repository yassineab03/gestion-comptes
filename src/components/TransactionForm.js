import { useMutation, useQuery } from "@apollo/client";
import { useState } from "react";
import { ADD_TRANSACTION } from "../graphql/mutations";
import { GET_ALL_COMPTES, GET_ALL_TRANSACTIONS } from "../graphql/queries";
import { TypeTransaction } from "../graphql/types";

const fieldClass = "mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2";

export default function TransactionForm() {
  const [compteId, setCompteId] = useState("");
  const [montant, setMontant] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState(TypeTransaction.DEPOT);
  const [created, setCreated] = useState(false);
  const { data, loading: comptesLoading, error: comptesError } = useQuery(GET_ALL_COMPTES);
  const comptes = data?.allComptes ?? [];
  const [addTransaction, { loading, error }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [GET_ALL_COMPTES, GET_ALL_TRANSACTIONS],
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setCreated(false);
    try {
      await addTransaction({
        variables: { transactionRequest: { compteId, montant: Number(montant), date, type } },
      });
      setMontant("");
      setCreated(true);
    } catch {
      // Apollo expose l'erreur et les champs restent disponibles.
    }
  }

  return (
    <section aria-labelledby="creation-transaction" className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 id="creation-transaction" className="mb-4 text-xl font-semibold">Ajouter une transaction</h2>
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="transaction-compte" className="text-sm font-medium">Compte</label>
          <select
            id="transaction-compte"
            className={fieldClass}
            value={compteId}
            onChange={(event) => setCompteId(event.target.value)}
            disabled={loading || comptesLoading || comptes.length === 0}
            required
          >
            <option value="">{comptesLoading ? "Chargement…" : "Choisir un compte"}</option>
            {comptes.map((compte) => (
              <option key={compte.id} value={compte.id}>Compte {compte.id} · {compte.type}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="transaction-type" className="text-sm font-medium">Type d’opération</label>
          <select
            id="transaction-type"
            className={fieldClass}
            value={type}
            onChange={(event) => setType(event.target.value)}
            disabled={loading}
            required
          >
            <option value={TypeTransaction.DEPOT}>Dépôt</option>
            <option value={TypeTransaction.RETRAIT}>Retrait</option>
          </select>
        </div>
        <label className="text-sm font-medium">
          Montant (€)
          <input
            className={fieldClass}
            type="number"
            min="0.01"
            step="0.01"
            value={montant}
            onChange={(event) => setMontant(event.target.value)}
            disabled={loading}
            required
          />
        </label>
        <label className="text-sm font-medium">
          Date de l’opération
          <input
            className={fieldClass}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            disabled={loading}
            required
          />
        </label>
        <button
          type="submit"
          className="justify-self-start rounded bg-slate-900 px-4 py-2 font-medium text-white disabled:opacity-60 sm:col-span-2"
          disabled={loading || comptesLoading || comptes.length === 0}
        >
          {loading ? "Enregistrement…" : "Enregistrer la transaction"}
        </button>
      </form>
      {comptesError && <p className="mt-3 text-sm text-rose-700" role="alert">Impossible de charger les comptes.</p>}
      {!comptesLoading && !comptesError && comptes.length === 0 && (
        <p className="mt-3 text-sm text-slate-600">Crée un compte pour enregistrer une transaction.</p>
      )}
      {error && <p className="mt-3 text-sm text-rose-700" role="alert">Transaction refusée. {error.message}</p>}
      {created && <p className="mt-3 text-sm text-emerald-700" role="status">Transaction enregistrée.</p>}
    </section>
  );
}

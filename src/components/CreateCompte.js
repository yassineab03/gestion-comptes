import { useMutation } from "@apollo/client";
import { useState } from "react";
import { SAVE_COMPTE } from "../graphql/mutations";
import { GET_ALL_COMPTES } from "../graphql/queries";
import { TypeCompte } from "../graphql/types";

const fieldClass = "mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2";

export default function CreateCompte() {
  const [solde, setSolde] = useState("");
  const [type, setType] = useState(TypeCompte.COURANT);
  const [created, setCreated] = useState(false);
  const [saveCompte, { loading, error }] = useMutation(SAVE_COMPTE, {
    refetchQueries: [GET_ALL_COMPTES],
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setCreated(false);
    try {
      await saveCompte({ variables: { compte: { solde: Number(solde), type } } });
      setSolde("");
      setType(TypeCompte.COURANT);
      setCreated(true);
    } catch {
      // Apollo expose l'erreur sous le formulaire et la saisie reste disponible.
    }
  }

  return (
    <section aria-labelledby="creation-compte" className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 id="creation-compte" className="mb-4 text-xl font-semibold">Créer un compte</h2>
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-sm font-medium">
          Solde initial (€)
          <input
            className={fieldClass}
            type="number"
            step="0.01"
            value={solde}
            onChange={(event) => setSolde(event.target.value)}
            disabled={loading}
            required
          />
        </label>
        <div>
          <label htmlFor="type-compte" className="text-sm font-medium">Type</label>
          <select
            id="type-compte"
            className={fieldClass}
            value={type}
            onChange={(event) => setType(event.target.value)}
            disabled={loading}
            required
          >
            <option value={TypeCompte.COURANT}>Courant</option>
            <option value={TypeCompte.EPARGNE}>Épargne</option>
          </select>
        </div>
        <button
          className="rounded bg-slate-900 px-4 py-2 font-medium text-white disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          {loading ? "Création…" : "Créer un compte"}
        </button>
      </form>
      {error && <p className="mt-3 text-sm text-rose-700" role="alert">Création impossible. {error.message}</p>}
      {created && <p className="mt-3 text-sm text-emerald-700" role="status">Compte créé.</p>}
    </section>
  );
}

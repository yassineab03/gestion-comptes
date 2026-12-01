import { ApolloProvider } from "@apollo/client";
import { client } from "./apollo/client";
import CompteList from "./components/CompteList";
import CreateCompte from "./components/CreateCompte";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

export default function App() {
  return (
    <ApolloProvider client={client}>
      <main className="min-h-screen bg-slate-50 px-5 py-10 text-slate-900">
        <div className="mx-auto max-w-screen-2xl">
          <h1 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
            Gestion des comptes et transactions
          </h1>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="min-w-0 space-y-6">
              <CreateCompte />
              <CompteList />
            </div>
            <div className="min-w-0 space-y-6">
              <TransactionForm />
              <TransactionList />
            </div>
          </div>
        </div>
      </main>
    </ApolloProvider>
  );
}

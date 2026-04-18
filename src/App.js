import './App.css';
import Graph from './components/Graph';
import Form from './components/Form';
import { supabase } from "./supabaseClient";
import { useEffect, useState } from "react";

// 🔐 Simple Login UI
function Login() {
  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google"
    });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl mb-6">FinSight AI</h1>

      <button
        onClick={loginWithGoogle}
        className="bg-indigo-500 text-white px-6 py-2 rounded hover:bg-indigo-600"
      >
        Login with Google
      </button>
    </div>
  );
}

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    // get session on load
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    // listen for login/logout
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  // 🔥 If not logged in → show login
  if (!session) {
    return <Login />;
  }

  // ✅ Logged in → show your app (UNCHANGED)
  return (
    <div className="App">
      <div className="container mx-auto max-w-6xl text-center drop-shadow-lg text-gray-800">

        {/* Header with logout */}
        <div className="flex justify-between items-center bg-slate-800 text-white px-6 py-4 rounded mb-10">
          <h1 className="text-2xl">Expense Tracker</h1>

          <button
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.reload();
            }}
            className="bg-red-500 px-4 py-1 rounded"
          >
            Logout
          </button>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          <Graph />
          <Form />
        </div>
      </div>
    </div>
  );
}

export default App;
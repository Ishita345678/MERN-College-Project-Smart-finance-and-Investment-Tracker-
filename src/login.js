import React from "react";
import { supabase } from "./supabaseClient";

export default function Login() {

  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google"
    });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl mb-6">FinSight AI</h1>

      <button
        onClick={loginWithGoogle}
        className="bg-indigo-500 text-white px-6 py-2 rounded"
      >
        Login with Google
      </button>
    </div>
  );
}
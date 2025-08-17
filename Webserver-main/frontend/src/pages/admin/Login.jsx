
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e){
    e.preventDefault();
    try {
      await login(email, password);
      window.location.href="/admin";
    } catch (e) {
      setErr("שגיאה בהתחברות, בדוק אימייל וסיסמה");
    }
  }
  return (
    <div className="max-w-sm mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">כניסה לאדמין</h1>
      <form onSubmit={onSubmit} className="grid gap-3">
        <input className="border p-2 rounded" placeholder="אימייל" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2 rounded" type="password" placeholder="סיסמה" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <button className="bg-blue-600 text-white p-2 rounded">התחבר</button>
      </form>
    </div>
  );
}

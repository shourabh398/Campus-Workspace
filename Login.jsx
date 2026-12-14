import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { LockKeyhole, Mail } from "lucide-react";
import { auth, missing } from "../lib/firebase";
import { isInstitutionalEmail } from "../lib/institutionalEmail";
import { Alert, Button, Card, Input } from "../components/ui";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  async function handleSubmit(e) {
    e.preventDefault(); setError("");
    if (missing.length) return setError("Firebase is not configured. Please complete the setup first.");
    if (!isInstitutionalEmail(email)) return setError("Use an institutional email address ending in ac.bd (for example, student@iiuc.ac.bd).");
    setBusy(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email.trim(), password);
      await result.user.reload();
      if (!result.user.emailVerified) {
        await signOut(auth);
        setError("Your email is not verified yet. Open the verification email, verify your account, then sign in again.");
        return;
      }
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (err) {
      setError(err.code === "auth/invalid-credential" ? "Incorrect email or password." : err.message);
    } finally { setBusy(false); }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-aside"><div className="auth-aside-content"><span className="eyebrow">WELCOME BACK</span><h1>Your learning<br />space is waiting.</h1><p>Sign in to return to your notes, ideas and personal workspace.</p><div className="aside-decoration">CW<span>.</span></div></div></div>
      <Card className="auth-card">
        <div className="auth-heading"><span className="auth-icon"><LockKeyhole /></span><p className="eyebrow">CAMPUS WORKSPACE</p><h2>Sign in</h2><p>Use your verified institutional email.</p></div>
        {location.state?.message && <Alert type="warning">{location.state.message}</Alert>}
        {error && <Alert type="error">{error}</Alert>}
        <form onSubmit={handleSubmit} className="auth-form">
          <label className="field-label" htmlFor="email">Institutional email</label>
          <div className="input-icon"><Mail size={17} /><Input id="email" type="email" autoComplete="email" placeholder="you@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <label className="field-label" htmlFor="password">Password</label>
          <Input id="password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button type="submit" className="full-width" disabled={busy}>{busy ? "Signing in…" : "Sign in to workspace"}</Button>
        </form>
        <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
      </Card>
    </div>
  );
}

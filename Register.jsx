import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { UserPlus } from "lucide-react";
import { auth, missing } from "../lib/firebase";
import { isInstitutionalEmail } from "../lib/institutionalEmail";
import { Alert, Button, Card, Input } from "../components/ui";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setSuccess("");
    if (missing.length) return setError("Firebase is not configured. Please complete the setup first.");
    if (!isInstitutionalEmail(email)) return setError("Only institutional addresses ending in ac.bd are accepted.");
    if (password.length < 6) return setError("Password must contain at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await sendEmailVerification(credential.user);
      await signOut(auth);
      setSuccess("Your account has been created. Check your inbox (and spam folder) for the verification email. Verify it before signing in.");
    } catch (err) {
      setError(err.code === "auth/email-already-in-use" ? "An account already exists for this email." : err.message);
    } finally { setBusy(false); }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-aside register-aside"><div className="auth-aside-content"><span className="eyebrow">START WITH CLARITY</span><h1>Build your<br />own study space.</h1><p>One account for your notes, thoughts and everyday university learning.</p><div className="aside-decoration">CW<span>.</span></div></div></div>
      <Card className="auth-card">
        <div className="auth-heading"><span className="auth-icon"><UserPlus /></span><p className="eyebrow">JOIN THE WORKSPACE</p><h2>Create account</h2><p>Register with your institutional email.</p></div>
        {error && <Alert type="error">{error}</Alert>}
        {success && <Alert type="success">{success} <button className="inline-link" onClick={() => navigate("/login")}>Go to sign in</button></Alert>}
        <form onSubmit={handleSubmit} className="auth-form">
          <label className="field-label" htmlFor="email">Institutional email</label>
          <Input id="email" type="email" autoComplete="email" placeholder="you@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <p className="field-hint">Accepted domain: ac.bd and institutional subdomains such as iiuc.ac.bd.</p>
          <label className="field-label" htmlFor="password">Password</label>
          <Input id="password" type="password" autoComplete="new-password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <label className="field-label" htmlFor="confirm">Confirm password</label>
          <Input id="confirm" type="password" autoComplete="new-password" placeholder="Enter password again" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          <Button type="submit" className="full-width" disabled={busy}>{busy ? "Creating account…" : "Create account"}</Button>
        </form>
        <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
      </Card>
    </div>
  );
}

import { FormEvent, useState } from "react";
import { api } from "../../api/client";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

export function SecurityManagerPage() {
  const { user } = useAuth();
  const [current_password, setCurrent] = useState("");
  const [new_password, setNew] = useState("");
  const [message, setMessage] = useState("");

  async function save(event: FormEvent) {
    event.preventDefault();
    try {
      await api.post("/api/auth/change-password/", { current_password, new_password }, true);
      setMessage("Password updated.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update password.");
    }
  }

  return (
    <form className="admin-form" onSubmit={save}>
      <h1>Admin & Security</h1>
      <p>Signed in as {user?.username} ({user?.email})</p>
      <p className="muted">Passwords are hashed by Django. Never store a passcode in JavaScript.</p>
      <input type="password" placeholder="Current password" value={current_password} onChange={(e) => setCurrent(e.target.value)} />
      <input type="password" placeholder="New password" value={new_password} onChange={(e) => setNew(e.target.value)} />
      <Button type="submit">Change password</Button>
      {message ? <p>{message}</p> : null}
    </form>
  );
}

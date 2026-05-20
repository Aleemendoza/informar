import { registerEditorAccountAction } from "../actions";

export default async function RegisterPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const query = await searchParams;

  return (
    <main className="admin-auth-shell">
      <div className="admin-auth-card">
        <p className="admin-eyebrow admin-eyebrow--accent">Alta editorial</p>
        <h1 style={{ marginTop: 8, color: "#1d1b1a" }}>Crear cuenta</h1>
        <p style={{ color: "#6f6a66" }}>Alta de usuario editorial con rol inicial de redactor.</p>

        {query.error ? <div className="admin-message admin-message--error">{query.error}</div> : null}

        <form action={registerEditorAccountAction} className="admin-form" style={{ marginTop: 20 }}>
          <input name="fullName" placeholder="Nombre y apellido" className="admin-field" />
          <input name="email" type="email" placeholder="Email" autoComplete="email" className="admin-field" />
          <input
            name="password"
            type="password"
            placeholder="Contrasena"
            autoComplete="new-password"
            className="admin-field"
          />
          <button type="submit" className="admin-button admin-button--primary">
            Crear cuenta
          </button>
        </form>

        <div className="admin-auth-links">
          <a href="/login" className="admin-button admin-button--secondary">
            Volver al login
          </a>
        </div>
      </div>
    </main>
  );
}

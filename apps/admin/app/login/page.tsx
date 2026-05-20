import Link from "next/link";
import { bootstrapAdminAction, signInAction } from "../actions";

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const query = await searchParams;

  return (
    <main className="admin-auth-shell">
      <div className="admin-auth-card">
        <p className="admin-eyebrow admin-eyebrow--accent">Informar Admin</p>
        <h1 style={{ marginTop: 8, color: "#1d1b1a" }}>Ingreso editorial</h1>
        <p style={{ color: "#6f6a66" }}>Acceso al panel para publicar, editar y administrar la cobertura.</p>

        {query.error ? <div className="admin-message admin-message--error">{query.error}</div> : null}

        <form action={signInAction} className="admin-form" style={{ marginTop: 20 }}>
          <input name="email" type="email" placeholder="Email" autoComplete="email" className="admin-field" />
          <input
            name="password"
            type="password"
            placeholder="Contrasena"
            autoComplete="current-password"
            className="admin-field"
          />
          <button type="submit" className="admin-button admin-button--primary">
            Ingresar
          </button>
        </form>

        <div
          style={{
            marginTop: 18,
            paddingTop: 18,
            borderTop: "1px solid rgba(111,106,102,0.14)",
            display: "grid",
            gap: 12
          }}
        >
          <div
            style={{
              borderRadius: 16,
              background: "rgba(249,115,22,0.08)",
              color: "#7c2d12",
              padding: 14,
              fontSize: 14,
              lineHeight: 1.5
            }}
          >
            <strong>Admin de arranque</strong>
            <div>Email: admin@informar.local</div>
            <div>Password: Admin123456!</div>
          </div>

          <form action={bootstrapAdminAction}>
            <button type="submit" className="admin-button admin-button--secondary" style={{ width: "100%" }}>
              Crear e ingresar con admin demo
            </button>
          </form>

          <div className="admin-auth-links">
            <Link href="/register" className="admin-button admin-button--secondary">
              Crear cuenta editorial
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

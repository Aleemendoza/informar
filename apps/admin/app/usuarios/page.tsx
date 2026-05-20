import { AdminFrame } from "../_components/admin-frame";
import { requireAdminSession } from "../../lib/auth";
import { listAdminUsers } from "../../lib/data";

export default async function AdminUsersPage() {
  const { supabase, user, roles } = await requireAdminSession();
  const users = await listAdminUsers(supabase);

  return (
    <AdminFrame
      active="usuarios"
      title="Usuarios"
      description="Vista basica de cuentas editoriales y sus roles principales para operacion diaria."
      userEmail={user.email}
      roles={roles}
    >
      <section className="admin-panel" style={{ marginTop: 24 }}>
        <div className="admin-panel__body">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Alta</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item) => (
                <tr key={item.id}>
                  <td>{item.fullName}</td>
                  <td>{item.email}</td>
                  <td>{item.primaryRole}</td>
                  <td>{item.createdAt ? new Date(item.createdAt).toLocaleDateString("es-AR") : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!users.length ? <p className="admin-empty">Todavia no hay usuarios editoriales cargados.</p> : null}
        </div>
      </section>
    </AdminFrame>
  );
}

import { useState } from "react";
import useApi from "../../hooks/useApi";
import { createStaff, listUsers, updateUser } from "../../services/user.service";
import { errorMessage } from "../../services/api";
import { STAFF_ROLES } from "../../utils/constants";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";

export default function Users() {
  const { data, loading, error, run } = useApi(() => listUsers(), []);
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: "", email: "", password: "", role: "SALES_EXECUTIVE" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const add = async (e) => {
    e.preventDefault(); setErr("");
    try { await createStaff(f); setOpen(false); setF({ name: "", email: "", password: "", role: "SALES_EXECUTIVE" }); run(); }
    catch (ex) { setErr(errorMessage(ex)); }
  };
  return (
    <>
      <div className="row spread"><h1>Employees and Users</h1><Button onClick={() => setOpen(true)}>+ Add Employee</Button></div>
      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={run} /> : (
        <div className="table-wrap card"><table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{data.map((u) => (
            <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td><span className="badge">{u.role}</span></td><td>{u.is_active ? "Active" : "Disabled"}</td>
              <td><Button size="sm" variant={u.is_active ? "danger" : "secondary"} onClick={async () => { await updateUser(u.id, { is_active: !u.is_active }); run(); }}>{u.is_active ? "Deactivate" : "Activate"}</Button></td></tr>))}</tbody>
        </table></div>
      )}
      <Modal open={open} title="Add Employee" onClose={() => setOpen(false)}>
        <form onSubmit={add}>
          {err && <div className="alert">{err}</div>}
          <Input label="Name" required value={f.name} onChange={set("name")} />
          <Input label="Email" type="email" required value={f.email} onChange={set("email")} />
          <Input label="Temporary password" type="password" required minLength={8} value={f.password} onChange={set("password")} />
          <Input label="Role" as="select" value={f.role} onChange={set("role")}>{STAFF_ROLES.map((r) => <option key={r}>{r}</option>)}</Input>
          <div className="row"><Button>Create</Button><Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button></div>
        </form>
      </Modal>
    </>
  );
}

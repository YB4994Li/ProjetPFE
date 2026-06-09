import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import axios from 'axios';
import {
  ActionIconButton,
  Icon,
  PageShell,
  Panel,
  Pill,
  Sidebar,
  StatCard,
  Topbar
} from '../components/PortalLayout';

const roleTone = {
  directeur: 'red',
  formateur: 'violet',
  student: 'blue'
};

const roleLabel = {
  directeur: 'Director',
  formateur: 'Formador',
  student: 'Estudiante'
};

const DirecteurDashboard = () => {
  const navigate = useNavigate();
  const userString = localStorage.getItem('user');
  const currentUser = userString ? JSON.parse(userString).user : null;

  const [activeTab, setActiveTab] = useState('efms');
  const [efms, setEfms] = useState([]);
  const [users, setUsers] = useState([]);

  const [selectedFormateur, setSelectedFormateur] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editFormData, setEditFormData] = useState({ nom: '', email: '', role: '', modules: '' });

  const [newUser, setNewUser] = useState({
    nom: '',
    email: '',
    motDePasse: '',
    role: 'formateur'
  });

  const fetchDonnees = async () => {
    try {
      const resEfms = await axios.get('http://localhost:5005/api/exams');
      setEfms(resEfms.data);

      const resUsers = await axios.get('http://localhost:5005/api/users');
      setUsers(resUsers.data);

      setLoading(false);
    } catch (error) {
      console.error('Error al obtener los datos:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonnees();
  }, []);

  const handleDeleteEfm = async (id) => {
    if (window.confirm('¿Seguro que quieres eliminar este EFM definitivamente? (También se eliminarán los PDF.)')) {
      try {
        await axios.delete(`http://localhost:5005/api/exams/${id}`);
        alert('El EFM y sus archivos se eliminaron correctamente!');
        fetchDonnees();
      } catch (error) {
        console.error('Error al eliminar el EFM:', error);
        alert('Ha ocurrido un problema. No se pudo eliminar el EFM!');
      }
    }
  };

  const handleUserInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5005/api/users/add', newUser);
      const userCree = response.data.user;

      alert('Usuario creado correctamente!');
      setNewUser({ nom: '', email: '', motDePasse: '', role: 'formateur' });
      fetchDonnees();

      if (userCree.role === 'formateur') {
        openEditModal(userCree);
      }
    } catch (error) {
      console.error(error);
      alert('Problema! (Puede que el correo ya esté en uso.)');
    }
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setEditFormData({
      nom: user.nom,
      email: user.email,
      role: user.role,
      modules: user.modules ? user.modules.join(', ') : ''
    });
    setShowEditModal(true);
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({ ...editFormData, [name]: value });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const modulesArray = editFormData.modules.split(',').map((m) => m.trim()).filter((m) => m !== '');
      const dataToUpdate = { ...editFormData, modules: modulesArray };

      await axios.put(`http://localhost:5005/api/users/${editingUser._id}`, dataToUpdate);
      alert('Información actualizada correctamente!');
      setShowEditModal(false);
      fetchDonnees();
    } catch (error) {
      console.error(error);
      alert('Error al modificar la información!');
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('¿Seguro que quieres eliminar este usuario?')) {
      try {
        await axios.delete(`http://localhost:5005/api/users/${id}`);
        alert('El usuario se eliminó correctamente!');
        fetchDonnees();
      } catch (error) {
        console.error(error);
        alert('Error al eliminar el usuario!');
      }
    }
  };

  const handleResetPassword = async (id, nom) => {
    const nouveauMotDePasse = window.prompt(`Escribe la nueva contraseña del usuario: ${nom}`);
    if (nouveauMotDePasse && nouveauMotDePasse.trim() !== '') {
      try {
        await axios.put(`http://localhost:5005/api/users/${id}/password`, { nouveauMotDePasse });
        alert(`La contraseña de ${nom} se cambió correctamente!`);
      } catch (error) {
        console.error(error);
        alert('Error al cambiar la contraseña!');
      }
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const formateurs = users.filter((u) => u.role === 'formateur');
  const students = users.filter((u) => u.role === 'student');
  const initials = currentUser?.nom?.charAt(0).toUpperCase() || 'D';

  const sidebar = (
    <Sidebar
      title="DIRECTOR"
      subtitle="Panel de administración"
      activeKey={activeTab}
      onLogout={handleLogout}
      logoutLabel="Cerrar sesión"
      items={[
        {
          key: 'efms',
          label: 'Gestión de EFM',
          icon: 'archive',
          onClick: () => {
            setActiveTab('efms');
            setSelectedFormateur(null);
            setSelectedModule(null);
          }
        },
        { key: 'users', label: 'Usuarios', icon: 'users', onClick: () => setActiveTab('users') }
      ]}
    />
  );

  return (
    <PageShell
      sidebar={sidebar}
      topbar={<Topbar avatar={initials} />}
    >
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-3 text-sm font-bold text-slate-900">
            <span>Director</span>
            <span className="text-slate-500">/</span>
            <span className="text-[#0752c8]">Panel de control</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-normal text-[#0b172a]">Bienvenido, Sr. Director</h1>
          <p className="mt-2 max-w-2xl text-xl text-slate-700">Aquí puedes controlar toda la aplicación.</p>
        </div>
      </div>

      <div className="mb-10 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="users" label="Usuarios activos" value={users.length} badge="+12%" tone="blue" />
        <StatCard icon="archive" label="EFM archivados" value={efms.length} badge="V2.4" tone="violet" />
        <StatCard icon="calendar" label="Formadores" value={formateurs.length} badge="Activo" tone="green" />
        <StatCard icon="database" label="Estudiantes" value={students.length} badge="64%" tone="blue" />
      </div>

      {loading ? (
        <Panel className="p-12 text-center">
          <div className="mx-auto mb-4 h-11 w-11 animate-spin rounded-full border-4 border-[#d7e4ff] border-t-[#0752c8]" />
          <p className="text-lg font-semibold text-slate-700">Cargando...</p>
        </Panel>
      ) : (
        <>
          <div className="mb-7 inline-flex overflow-hidden rounded-lg border border-slate-300 bg-[#eaf1ff] p-1">
            <button
              type="button"
              onClick={() => {
                setActiveTab('efms');
                setSelectedFormateur(null);
                setSelectedModule(null);
              }}
              className={`px-10 py-3 text-base font-extrabold transition ${activeTab === 'efms' ? 'rounded bg-white text-[#0752c8] shadow-sm' : 'text-slate-600'}`}
            >
              Gestionar EFM
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className={`px-10 py-3 text-base font-extrabold transition ${activeTab === 'users' ? 'rounded bg-white text-[#0752c8] shadow-sm' : 'text-slate-600'}`}
            >
              Gestionar usuarios
            </button>
          </div>

          {activeTab === 'efms' && (
            <div>
              {!selectedFormateur && (
                <Panel>
                  <div className="border-b border-slate-300 p-7">
                    <h2 className="text-2xl font-extrabold text-[#0b172a]">Selecciona un profesor (formador)</h2>
                  </div>
                  {formateurs.length === 0 ? (
                    <div className="p-10 text-slate-600">No hay ningún profesor registrado.</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="portal-table w-full">
                        <thead>
                          <tr>
                            <th>Formador</th>
                            <th>Correo electrónico</th>
                            <th>Archivos</th>
                            <th className="text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {formateurs.map((prof) => {
                            const profEfms = efms.filter((e) => e.formateurId && e.formateurId._id === prof._id);
                            return (
                              <tr key={prof._id} className="transition hover:bg-[#f8faff]">
                                <td>
                                  <div className="flex items-center gap-4">
                                    <span className="flex h-12 w-12 items-center justify-center rounded bg-[#dce9ff] text-lg font-extrabold text-[#0752c8]">
                                      {prof.nom.charAt(0).toUpperCase()}
                                    </span>
                                    <p className="text-lg font-extrabold text-[#0b172a]">{prof.nom}</p>
                                  </div>
                                </td>
                                <td>{prof.email}</td>
                                <td>
                                  <Pill tone="green">{profEfms.length} EFM en el archivo</Pill>
                                </td>
                                <td className="text-right">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedFormateur(prof)}
                                    className="inline-flex items-center gap-2 rounded px-4 py-2 text-base font-bold text-[#0752c8] transition hover:bg-[#eaf1ff]"
                                  >
                                    Entrar
                                    <Icon name="arrowRight" className="h-5 w-5" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Panel>
              )}

              {selectedFormateur && !selectedModule && (
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedFormateur(null)}
                    className="mb-6 inline-flex items-center gap-2 text-base font-bold text-slate-600 transition hover:text-[#0752c8]"
                  >
                    <Icon name="arrowLeft" className="h-5 w-5" />
                    Volver a la lista de profesores
                  </button>

                  <Panel>
                    <div className="border-b border-slate-300 p-7">
                      <h2 className="text-2xl font-extrabold text-[#0b172a]">Módulos de {selectedFormateur.nom}</h2>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="portal-table w-full">
                        <thead>
                          <tr>
                            <th>Módulo</th>
                            <th>EFMs</th>
                            <th>Estado</th>
                            <th className="text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[...new Set(efms.filter((e) => e.formateurId && e.formateurId._id === selectedFormateur._id).map((e) => e.module))].map((mod, index) => {
                            const modEfmsCount = efms.filter((e) => e.formateurId && e.formateurId._id === selectedFormateur._id && e.module === mod).length;
                            return (
                              <tr key={index} className="transition hover:bg-[#f8faff]">
                                <td className="text-lg font-extrabold">{mod}</td>
                                <td>{modEfmsCount} EFMs</td>
                                <td>
                                  <Pill tone="green">Disponible</Pill>
                                </td>
                                <td className="text-right">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedModule(mod)}
                                    className="inline-flex items-center gap-2 rounded px-4 py-2 text-base font-bold text-[#0752c8] transition hover:bg-[#eaf1ff]"
                                  >
                                    Ver los exámenes
                                    <Icon name="arrowRight" className="h-5 w-5" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    {efms.filter((e) => e.formateurId && e.formateurId._id === selectedFormateur._id).length === 0 && (
                      <div className="border-t border-slate-300 p-7 text-slate-600">Este profesor todavía no ha añadido ningún EFM.</div>
                    )}
                  </Panel>
                </div>
              )}

              {selectedFormateur && selectedModule && (
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedModule(null)}
                    className="mb-6 inline-flex items-center gap-2 text-base font-bold text-slate-600 transition hover:text-[#0752c8]"
                  >
                    <Icon name="arrowLeft" className="h-5 w-5" />
                    Volver a la lista de módulos
                  </button>

                  <Panel>
                    <div className="border-b border-slate-300 p-7">
                      <h2 className="text-2xl font-extrabold text-[#0b172a]">EFM: {selectedModule} (Prof.: {selectedFormateur.nom})</h2>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="portal-table w-full">
                        <thead>
                          <tr>
                            <th>Año</th>
                            <th>Fecha</th>
                            <th>Archivos</th>
                            <th className="text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {efms
                            .filter((e) => e.formateurId && e.formateurId._id === selectedFormateur._id && e.module === selectedModule)
                            .map((efm, index) => (
                              <tr key={index} className="transition hover:bg-[#f8faff]">
                                <td className="text-lg font-extrabold">{efm.annee}</td>
                                <td>{new Date(efm.dateExamen).toLocaleDateString('es-ES')}</td>
                                <td>
                                  <div className="flex gap-2">
                                    <ActionIconButton href={`http://localhost:5005/uploads/${efm.sujetPdf}`} title="Enunciado" icon="file" tone="blue" />
                                    <ActionIconButton href={`http://localhost:5005/uploads/${efm.correctionPdf}`} title="Corrección" icon="shield" tone="green" />
                                  </div>
                                </td>
                                <td className="text-right">
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteEfm(efm._id)}
                                    className="inline-flex items-center gap-2 rounded px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-50"
                                  >
                                    <Icon name="trash" className="h-5 w-5" />
                                    Eliminar
                                  </button>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </Panel>
                </div>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
              <Panel className="p-7 xl:col-span-1">
                <h3 className="mb-6 border-b border-slate-300 pb-4 text-2xl font-extrabold text-[#0b172a]">Añadir una cuenta</h3>
                <form onSubmit={handleAddUser} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Nombre completo</label>
                    <input type="text" name="nom" value={newUser.nom} onChange={handleUserInputChange} required className="portal-input" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Correo electrónico</label>
                    <input type="email" name="email" value={newUser.email} onChange={handleUserInputChange} required className="portal-input" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Contraseña</label>
                    <input type="password" name="motDePasse" value={newUser.motDePasse} onChange={handleUserInputChange} required className="portal-input" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Rol</label>
                    <select name="role" value={newUser.role} onChange={handleUserInputChange} className="portal-input">
                      <option value="directeur">Director</option>
                      <option value="formateur">Formador</option>
                      <option value="student">Estudiante</option>
                    </select>
                  </div>
                  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0752c8] px-4 py-3 text-base font-bold text-white transition hover:bg-[#0046ad]">
                    <Icon name="plus" className="h-5 w-5" />
                    Crear cuenta
                  </button>
                </form>
              </Panel>

              <Panel className="overflow-hidden xl:col-span-2">
                <div className="flex flex-col gap-4 border-b border-slate-300 p-7 lg:flex-row lg:items-center lg:justify-between">
                  <h3 className="text-2xl font-extrabold text-[#0b172a]">Lista de usuarios</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <Pill tone="blue">Total: {users.length}</Pill>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="portal-table w-full">
                    <thead>
                      <tr>
                        <th>Usuario</th>
                        <th>Correo electrónico</th>
                        <th>Rol</th>
                        <th className="text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u, i) => (
                        <tr key={i} className="transition hover:bg-[#f8faff]">
                          <td>
                            <div className="flex items-center gap-4">
                              <span className="flex h-12 w-12 items-center justify-center rounded bg-[#dce9ff] text-base font-extrabold text-[#0752c8]">
                                {u.nom.charAt(0).toUpperCase()}
                              </span>
                              <p className="text-lg font-extrabold text-[#0b172a]">{u.nom}</p>
                            </div>
                          </td>
                          <td>{u.email}</td>
                          <td>
                            <Pill tone={roleTone[u.role] || 'slate'}>{roleLabel[u.role] || u.role}</Pill>
                          </td>
                          <td className="text-right">
                            <div className="flex justify-end gap-1">
                              <ActionIconButton onClick={() => openEditModal(u)} title="Editar usuario" icon="edit" tone="blue" />
                              <ActionIconButton onClick={() => handleResetPassword(u._id, u.nom)} title="Cambiar contraseña" icon="key" tone="slate" />
                              <ActionIconButton onClick={() => handleDeleteUser(u._id)} title="Eliminar" icon="trash" tone="red" />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>
            </div>
          )}
        </>
      )}

      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">
          <Panel className="relative w-full max-w-lg p-8 shadow-[0_24px_60px_rgba(15,23,42,0.32)]">
            <button
              type="button"
              onClick={() => setShowEditModal(false)}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded border border-slate-300 text-slate-600 transition hover:bg-slate-100"
            >
              X
            </button>
            <h3 className="mb-6 border-b border-slate-300 pb-4 text-2xl font-extrabold text-[#0b172a]">Editar usuario</h3>
            <form onSubmit={handleUpdateUser} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Nombre</label>
                <input type="text" name="nom" value={editFormData.nom} onChange={handleEditFormChange} required className="portal-input" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Correo electrónico</label>
                <input type="email" name="email" value={editFormData.email} onChange={handleEditFormChange} required className="portal-input" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Rol</label>
                <select name="role" value={editFormData.role} onChange={handleEditFormChange} className="portal-input">
                  <option value="directeur">Director</option>
                  <option value="formateur">Formador</option>
                  <option value="student">Estudiante</option>
                </select>
              </div>

              {editFormData.role === 'formateur' && (
                <div className="rounded-lg border border-[#bcd5ff] bg-[#f4f8ff] p-4">
                  <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-[#0752c8]">Módulos que enseña</label>
                  <p className="mb-3 text-sm text-slate-600">Sepáralos con comas (,) - por ejemplo: React, Laravel, UML</p>
                  <textarea
                    name="modules"
                    value={editFormData.modules}
                    onChange={handleEditFormChange}
                    className="portal-input min-h-24"
                    placeholder="HTML, CSS, JavaScript..."
                  />
                </div>
              )}

              <div className="flex gap-4 pt-2">
                <button type="button" onClick={() => setShowEditModal(false)} className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 font-bold text-slate-700 transition hover:bg-slate-50">
                  Cancelar
                </button>
                <button type="submit" className="flex-1 rounded-lg bg-[#0752c8] px-4 py-3 font-bold text-white transition hover:bg-[#0046ad]">
                  Guardar
                </button>
              </div>
            </form>
          </Panel>
        </div>
      )}
    </PageShell>
  );
};

export default DirecteurDashboard;

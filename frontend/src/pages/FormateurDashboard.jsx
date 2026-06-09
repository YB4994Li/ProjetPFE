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

const FormateurDashboard = () => {
  const navigate = useNavigate();

  const userString = localStorage.getItem('user');
  const currentUser = userString ? JSON.parse(userString).user : null;

  const [activeTab, setActiveTab] = useState('ajouter');
  const [mesEfms, setMesEfms] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);
  const [loading, setLoading] = useState(false);

  const [module, setModule] = useState('');
  const [annee, setAnnee] = useState('');
  const [dateExamen, setDateExamen] = useState('');
  const [sujetFile, setSujetFile] = useState(null);
  const [correctionFile, setCorrectionFile] = useState(null);

  const fetchMesEfms = async () => {
    setLoading(true);
    try {
      const userStr = localStorage.getItem('user');
      const profId = userStr ? JSON.parse(userStr).user.id : null;

      if (!profId) return;

      const res = await axios.get('http://localhost:5005/api/exams');
      const myExams = res.data.filter((e) => e.formateurId && (e.formateurId._id === profId || e.formateurId === profId));
      setMesEfms(myExams);
    } catch (error) {
      console.error('Error al obtener los archivos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMesEfms();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!sujetFile || !correctionFile) {
      alert('Debes seleccionar ambos PDF (enunciado y corrección)!');
      return;
    }

    if (!currentUser || !currentUser.id) {
      alert('Problema: no encontramos el ID del profesor. Cierra sesión e inicia sesión de nuevo.');
      return;
    }

    const formData = new FormData();
    formData.append('module', module);
    formData.append('annee', annee);
    formData.append('dateExamen', dateExamen);
    formData.append('formateurId', JSON.parse(localStorage.getItem('user')).user.id);
    formData.append('sujetFile', sujetFile);
    formData.append('correctionFile', correctionFile);

    try {
      await axios.post('http://localhost:5005/api/exams/add', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('El EFM se añadió correctamente al archivo!');

      setModule('');
      setAnnee('');
      setDateExamen('');
      setSujetFile(null);
      setCorrectionFile(null);
      fetchMesEfms();
      setActiveTab('archives');
    } catch (error) {
      console.error(error);
      alert('Error al registrar el EFM.');
    }
  };

  const handleDeleteEfm = async (id) => {
    if (window.confirm('¿Seguro que quieres eliminar este EFM?')) {
      try {
        await axios.delete(`http://localhost:5005/api/exams/${id}`);
        alert('El EFM se eliminó correctamente!');
        fetchMesEfms();
      } catch (error) {
        console.error(error);
        alert('Error al eliminar el EFM.');
      }
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const mesModulesUniques = [...new Set(mesEfms.map((e) => e.module))];
  const initials = currentUser?.nom?.charAt(0).toUpperCase() || 'F';

  const sidebar = (
    <Sidebar
      title="Portal EFM"
      subtitle="Portal académico"
      activeKey={activeTab}
      onLogout={handleLogout}
      logoutLabel="Cerrar sesión"
      action={{
        label: 'Nuevo archivo',
        icon: 'plus',
        tone: 'green',
        onClick: () => {
          setActiveTab('ajouter');
          setSelectedModule(null);
        }
      }}
      items={[
        {
          key: 'ajouter',
          label: 'Añadir EFM',
          icon: 'upload',
          onClick: () => {
            setActiveTab('ajouter');
            setSelectedModule(null);
          }
        },
        {
          key: 'archives',
          label: 'Mis archivos',
          icon: 'archive',
          onClick: () => setActiveTab('archives')
        }
      ]}
    />
  );

  return (
    <PageShell
      sidebar={sidebar}
      topbar={
        <Topbar
          showImport
          importLabel="Importar EFM"
          onImport={() => {
            setActiveTab('ajouter');
            setSelectedModule(null);
          }}
          avatar={initials}
        />
      }
    >
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="mb-4 flex items-center gap-3 text-sm font-bold text-slate-900">
            <span>Espacio formador</span>
            <span className="text-slate-500">&gt;</span>
            <span className="text-[#08734f]">Panel de control</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-normal text-[#0b172a]">Bienvenido, Sr. {currentUser?.nom}!</h1>
          <p className="mt-3 text-xl text-slate-700">Aquí puedes añadir y gestionar los archivos de los EFM.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setActiveTab('ajouter');
            setSelectedModule(null);
          }}
          className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#08734f] px-6 py-4 text-lg font-bold text-white shadow-sm transition hover:bg-[#065f41]"
        >
          <Icon name="upload" className="h-6 w-6" />
          Importar EFM
        </button>
      </div>

      <div className="mb-10 grid grid-cols-1 gap-7 xl:grid-cols-3">
        <StatCard icon="archive" label="Total de archivos" value={mesEfms.length} badge="+12% esta sesión" tone="green" />
        <StatCard icon="school" label="Módulos gestionados" value={mesModulesUniques.length} badge="Activo" tone="violet" />
        <div className="relative overflow-hidden rounded-lg border border-[#065f41] bg-[#08734f] p-8 text-white shadow-sm">
          <Icon name="shield" className="absolute -bottom-8 right-4 h-36 w-36 text-white/12" />
          <h2 className="text-2xl font-extrabold">Estado de la cuenta</h2>
          <p className="mt-3 text-lg leading-relaxed text-emerald-50">Tu perfil está certificado. Puedes validar los archivos de los estudiantes.</p>
          <p className="mt-7 flex items-center gap-3 text-lg font-extrabold">
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
            VERIFICADO
          </p>
        </div>
      </div>

      {activeTab === 'ajouter' && (
        <Panel className="mx-auto max-w-4xl p-8">
          <div className="mb-8 border-b border-slate-300 pb-5">
            <h2 className="text-2xl font-extrabold text-[#0b172a]">Añadir un nuevo archivo EFM</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Módulo</label>
                <select value={module} onChange={(e) => setModule(e.target.value)} required className="portal-input">
                  <option value="">-- Selecciona el módulo --</option>
                  {currentUser?.modules?.length > 0 ? (
                    currentUser.modules.map((mod, i) => (
                      <option key={i} value={mod}>
                        {mod}
                      </option>
                    ))
                  ) : (
                    <>
                      <option value="Desarrollo Front-end">Desarrollo Front-end</option>
                      <option value="Desarrollo Back-end">Desarrollo Back-end</option>
                      <option value="Bases de datos">Bases de datos</option>
                      <option value="Seguridad informática">Seguridad informática</option>
                    </>
                  )}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Año del EFM</label>
                <input
                  type="text"
                  value={annee}
                  onChange={(e) => setAnnee(e.target.value)}
                  required
                  placeholder="Ex: 2026"
                  className="portal-input"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-[0.12em] text-slate-600">Fecha exacta del examen</label>
              <input type="date" value={dateExamen} onChange={(e) => setDateExamen(e.target.value)} required className="portal-input" />
            </div>

            <div className="grid grid-cols-1 gap-6 rounded-lg border border-slate-300 bg-[#f8faff] p-6 md:grid-cols-2">
              <label className="block">
                <span className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-slate-600">
                  <Icon name="file" className="h-5 w-5 text-[#0752c8]" />
                  Enunciado del EFM (PDF)
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setSujetFile(e.target.files[0])}
                  required
                  className="block w-full text-sm text-slate-600 file:mr-4 file:rounded file:border-0 file:bg-[#0752c8] file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-[#0046ad]"
                />
              </label>
              <label className="block">
                <span className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-slate-600">
                  <Icon name="shield" className="h-5 w-5 text-[#08734f]" />
                  Corrección (PDF)
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setCorrectionFile(e.target.files[0])}
                  required
                  className="block w-full text-sm text-slate-600 file:mr-4 file:rounded file:border-0 file:bg-[#08734f] file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-[#065f41]"
                />
              </label>
            </div>

            <div className="text-right">
              <button type="submit" className="inline-flex items-center gap-3 rounded-lg bg-[#0752c8] px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#0046ad]">
                <Icon name="archive" className="h-5 w-5" />
                Guardar archivo
              </button>
            </div>
          </form>
        </Panel>
      )}

      {activeTab === 'archives' && (
        <div>
          {loading ? (
            <Panel className="p-12 text-center text-lg font-semibold text-slate-700">Cargando los archivos...</Panel>
          ) : !selectedModule ? (
            <Panel>
              <div className="flex flex-col gap-4 border-b border-slate-300 p-7 lg:flex-row lg:items-center lg:justify-between">
                <h2 className="text-2xl font-extrabold text-[#0b172a]">Módulos donde añadiste archivos</h2>
              </div>

              {mesModulesUniques.length === 0 ? (
                <div className="p-10 text-center text-slate-600">Todavía no has añadido ningún EFM a los archivos. Ve a "Añadir EFM" para empezar!</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="portal-table w-full">
                    <thead>
                      <tr>
                        <th>Módulo</th>
                        <th>Número de EFM</th>
                        <th>Estado</th>
                        <th className="text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mesModulesUniques.map((mod, index) => {
                        const count = mesEfms.filter((e) => e.module === mod).length;
                        return (
                          <tr key={index} className="transition hover:bg-[#f8faff]">
                            <td>
                              <div className="flex items-center gap-4">
                                <span className="flex h-12 w-12 items-center justify-center rounded bg-[#dff4ea] text-[#08734f]">
                                  <Icon name="archive" className="h-6 w-6" />
                                </span>
                                <p className="text-lg font-extrabold text-[#0b172a]">{mod}</p>
                              </div>
                            </td>
                            <td>{count} EFM registrados</td>
                            <td>
                              <Pill tone="green">Disponible</Pill>
                            </td>
                            <td className="text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedModule(mod)}
                                className="inline-flex items-center gap-2 rounded px-4 py-2 text-base font-bold text-[#0752c8] transition hover:bg-[#eaf1ff]"
                              >
                                Consultar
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
          ) : (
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
                  <h2 className="text-2xl font-extrabold text-[#0b172a]">Archivos: {selectedModule}</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="portal-table w-full">
                    <thead>
                      <tr>
                        <th>Año</th>
                        <th>Fecha del examen</th>
                        <th>Archivos (PDF)</th>
                        <th className="text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mesEfms
                        .filter((e) => e.module === selectedModule)
                        .map((efm, index) => (
                          <tr key={index} className="transition hover:bg-[#f8faff]">
                            <td className="text-lg font-extrabold">{efm.annee}</td>
                            <td>{new Date(efm.dateExamen).toLocaleDateString('es-ES')}</td>
                            <td>
                              <div className="flex gap-2">
                                <ActionIconButton href={`http://localhost:5005/uploads/${efm.sujetPdf}`} title="Ver enunciado" icon="file" tone="blue" />
                                <ActionIconButton href={`http://localhost:5005/uploads/${efm.correctionPdf}`} title="Ver corrección" icon="shield" tone="green" />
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
    </PageShell>
  );
};

export default FormateurDashboard;

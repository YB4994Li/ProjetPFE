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

const StudentDashboard = () => {
  const navigate = useNavigate();
  const userString = localStorage.getItem('user');
  const currentUser = userString ? JSON.parse(userString).user : null;

  const [selectedModule, setSelectedModule] = useState(null);
  const [modulesData, setModulesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEfms = async () => {
      try {
        const response = await axios.get('http://localhost:5005/api/exams');
        const efmsMnlBackend = response.data;

        const groupedModules = {};

        efmsMnlBackend.forEach((efm) => {
          if (!groupedModules[efm.module]) {
            groupedModules[efm.module] = {
              id: efm._id,
              nom: efm.module,
              formateur: efm.formateurId ? efm.formateurId.nom : 'Profesor',
              anciensEfm: []
            };
          }
          groupedModules[efm.module].anciensEfm.push({
            annee: efm.annee,
            date: new Date(efm.dateExamen).toLocaleDateString('es-ES'),
            sujet: `http://localhost:5005/uploads/${efm.sujetPdf}`,
            correction: `http://localhost:5005/uploads/${efm.correctionPdf}`
          });
        });

        setModulesData(Object.values(groupedModules));
        setLoading(false);
      } catch (error) {
        console.error('Error al obtener los EFM:', error);
        setLoading(false);
      }
    };

    fetchEfms();
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const initials = currentUser ? currentUser.nom.charAt(0).toUpperCase() : 'E';
  const totalEfms = modulesData.reduce((total, mod) => total + mod.anciensEfm.length, 0);

  const sidebar = (
    <Sidebar
      title="Portal EFM"
      subtitle="Portal académico"
      activeKey={selectedModule ? 'archives' : 'dashboard'}
      onLogout={handleLogout}
      logoutLabel="Cerrar sesión"
      items={[
        { key: 'dashboard', label: 'Panel de control', icon: 'grid', onClick: () => setSelectedModule(null) },
        { key: 'archives', label: 'Archivos EFM', icon: 'archive', onClick: () => setSelectedModule(null) }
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
          <div className="mb-4 flex items-center gap-3 text-sm font-bold text-slate-900">
            <span>Inicio</span>
            <span className="text-slate-500">&gt;</span>
            <span className="text-[#0752c8]">Panel de control</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-extrabold tracking-normal text-[#0b172a]">
              Bienvenido, {currentUser ? currentUser.nom : 'Estudiante'}!
            </h1>
            <Pill tone="blue">ESTUDIANTE</Pill>
          </div>
          <p className="mt-3 text-xl text-slate-700">Este es tu espacio para preparar bien el EFM.</p>
        </div>
      </div>

      <div className="mb-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
        <StatCard icon="file" label="Módulos archivados" value={modulesData.length} badge="+12 %" tone="blue" />
        <StatCard icon="archive" label="Documentos PDF" value={totalEfms * 2} badge="Sesión 2023-24" tone="violet" />
        <div className="relative overflow-hidden rounded-lg border border-[#0046ad] bg-[#0752c8] p-8 text-white shadow-sm">
          <div className="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(115deg,transparent,rgba(255,255,255,0.14))]" />
          <h2 className="relative text-2xl font-extrabold">Preparación EFM 2024</h2>
          <p className="relative mt-3 max-w-sm text-xl leading-relaxed text-blue-50">
            Nuevas correcciones disponibles para tus módulos.
          </p>
        </div>
      </div>

      {loading ? (
        <Panel className="p-12 text-center">
          <div className="mx-auto mb-4 h-11 w-11 animate-spin rounded-full border-4 border-[#d7e4ff] border-t-[#0752c8]" />
          <p className="text-lg font-semibold text-slate-700">Cargando los EFM desde el servidor...</p>
        </Panel>
      ) : !selectedModule ? (
        <Panel>
          <div className="border-b border-slate-300 p-7">
            <h2 className="text-2xl font-extrabold text-[#0b172a]">Selecciona el módulo</h2>
          </div>

          {modulesData.length === 0 ? (
            <div className="p-10 text-center text-slate-600">Todavía no hay ningún EFM en la base de datos.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="portal-table w-full">
                <thead>
                  <tr>
                    <th>Módulo</th>
                    <th>Formador</th>
                    <th>Archivos</th>
                    <th className="text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {modulesData.map((mod, index) => (
                    <tr key={mod.id || index} className="transition hover:bg-[#f8faff]">
                      <td>
                        <div className="flex items-center gap-4">
                          <span className="flex h-12 w-12 items-center justify-center rounded bg-[#e2e7ff] text-sm font-extrabold text-[#17115f]">
                            {mod.nom.slice(0, 2).toUpperCase()}
                          </span>
                          <div>
                            <p className="text-lg font-extrabold text-[#0b172a]">{mod.nom}</p>
                            <p className="mt-1 text-sm font-semibold text-slate-600">Módulo archivado</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-lg">{mod.formateur}</td>
                      <td>
                        <Pill tone="green">{mod.anciensEfm.length} EFM en el archivo</Pill>
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedModule(mod)}
                          className="inline-flex items-center gap-2 rounded px-4 py-2 text-base font-bold text-[#0752c8] transition hover:bg-[#eaf1ff]"
                        >
                          Ver
                          <Icon name="arrowRight" className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-slate-300 p-6 text-base text-slate-700">
            <span>Mostrando {modulesData.length} módulos</span>
          </div>
        </Panel>
      ) : (
        <div>
          <button
            type="button"
            onClick={() => setSelectedModule(null)}
            className="mb-6 inline-flex items-center gap-2 text-base font-bold text-slate-600 transition hover:text-[#0752c8]"
          >
            <Icon name="arrowLeft" className="h-5 w-5" />
            Volver a la lista
          </button>

          <Panel>
            <div className="border-b border-slate-300 p-7">
              <h2 className="text-3xl font-extrabold text-[#0b172a]">{selectedModule.nom}</h2>
              <p className="mt-2 text-lg text-slate-600">Archivo de EFM (correcciones)</p>
            </div>
            <div className="overflow-x-auto">
              <table className="portal-table w-full">
                <thead>
                  <tr>
                    <th>Año</th>
                    <th>Fecha del examen</th>
                    <th>Enunciado (PDF)</th>
                    <th>Corrección (PDF)</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedModule.anciensEfm.map((efm, index) => (
                    <tr key={index} className="transition hover:bg-[#f8faff]">
                      <td className="text-lg font-extrabold">{efm.annee}</td>
                      <td>{efm.date}</td>
                      <td>
                        <ActionIconButton href={efm.sujet} title="Ver enunciado" icon="file" tone="blue" />
                      </td>
                      <td>
                        <ActionIconButton href={efm.correction} title="Ver corrección" icon="shield" tone="green" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      )}
    </PageShell>
  );
};

export default StudentDashboard;

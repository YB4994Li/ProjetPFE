import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import { Icon } from '../components/PortalLayout';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = await authService.login(email, password);

      console.log('Bienvenido, conexión correcta!', data);

      const userRole = data.user.role;

      if (userRole === 'directeur') {
        navigate('/directeur-dashboard');
      } else if (userRole === 'formateur') {
        navigate('/formateur-dashboard');
      } else {
        navigate('/student-dashboard');
      }
    } catch (err) {
      setError(err.message || 'Hay un problema con la conexión. Verifica tus datos.');
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f7fc] px-4 py-10 text-[#0b172a]">
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl flex-col items-center justify-center">
        <div className="mb-6 flex h-[74px] w-[74px] items-center justify-center rounded-lg border border-slate-300 bg-white text-[#0752c8] shadow-sm">
          <Icon name="school" className="h-11 w-11" />
        </div>

        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-normal text-[#0b172a] md:text-5xl">Bienvenido</h1>
          <p className="mt-4 text-lg text-slate-700">Introduce tus datos para conectarte</p>
        </div>

        <section className="w-full max-w-[520px] rounded-lg border border-slate-300 bg-white shadow-[0_16px_36px_rgba(15,23,42,0.12)]">
          <div className="h-1 rounded-t-lg bg-[#075be8]" />
          <div className="p-8 md:p-10">
            {error && (
              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-600">
                {error}
              </div>
            )}

            <form className="space-y-7" onSubmit={handleSubmit}>
              <div>
                <label className="mb-3 block text-sm font-semibold uppercase tracking-[0.16em] text-slate-800">Correo electrónico</label>
                <div className="relative">
                  <Icon name="user" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    required
                    className="portal-input pl-12"
                    placeholder="tu correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold uppercase tracking-[0.16em] text-slate-800">Contraseña</label>
                <div className="relative">
                  <Icon name="lock" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="portal-input pl-12 pr-12"
                    placeholder="tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-[#0752c8]"
                    aria-label={showPassword ? 'Ocultar la contraseña' : 'Mostrar la contraseña'}
                  >
                    <Icon name="eye" className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded bg-[#0752c8] px-5 py-4 text-base font-bold text-white shadow-[0_8px_18px_rgba(7,82,200,0.24)] transition hover:bg-[#0046ad]"
              >
                Conectarse
                <Icon name="arrowRight" className="h-5 w-5" />
              </button>
            </form>

            <div className="mt-9 border-t border-slate-300 pt-7 text-center text-sm text-slate-500">
              <span className="italic">Acceso institucional filtrado</span>
            </div>
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-slate-600">
          <div className="mb-7 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700">
            <span className="h-2.5 w-2.5 rounded-full bg-[#08734f]" />
            Sistema en funcionamiento
          </div>
          <p className="text-base">(c) 2024 Portal de Archivos EFM. Todos los derechos reservados.</p>
        </footer>
      </main>
    </div>
  );
};

export default Login;

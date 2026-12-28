import { AuthLayout } from '../components/Layouts'

const LANDING_URL = 'https://lorengrz.github.io/landing-studyquest/'

// Replaces the whole app while there is no backend (VITE_MAINTENANCE=true): every screen needs the API.
const MaintenancePage = () => (
  <AuthLayout>
    <main className="flex flex-col items-center gap-4 text-center">
      <h2 className="text-xl font-extrabold text-primary">Estamos en mantenimiento</h2>
      <p className="text-sm text-secondary">
        Apagamos el servidor mientras lo mudamos. Por ahora no se puede iniciar sesión ni jugar, y todavía no
        tenemos fecha de vuelta.
      </p>
      <a
        href={LANDING_URL}
        className="min-h-11 px-5 inline-flex items-center rounded-lg bg-accent text-on-accent font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
      >
        Conocé StudyQuest
      </a>
    </main>
  </AuthLayout>
)

export default MaintenancePage

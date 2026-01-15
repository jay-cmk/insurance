import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import AnnouncementBar from '../components/AnnouncementBar.jsx';

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-radial from-brand-900/80 via-slate-950 to-slate-950 text-slate-50">
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-brand-500/10 via-transparent to-accent-500/5" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <AnnouncementBar />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-10 pt-6 md:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default Layout;



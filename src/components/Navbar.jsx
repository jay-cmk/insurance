import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogOut, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [advisorOpen, setAdvisorOpen] = useState(false);

  const advisorLinks = [
    { label: 'Insurance Advisors in New Delhi', slug: 'new-delhi' },
    { label: 'Insurance Advisors in Gurgaon', slug: 'gurgaon' },
    { label: 'Insurance Advisors in Faridabad', slug: 'faridabad' },
    { label: 'Insurance Advisors in Ghaziabad', slug: 'ghaziabad' },
    { label: 'Insurance Advisors in Noida', slug: 'noida' },
    { label: 'Insurance Advisors in Kolkata', slug: 'kolkata' },
    { label: 'Insurance Advisors in Hyderabad', slug: 'hyderabad' },
    { label: 'Insurance Advisors in Lucknow', slug: 'lucknow' },
    { label: 'Insurance Advisors in Mumbai', slug: 'mumbai' },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/80 backdrop-blur-glass">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-[13px] md:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glass-soft">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold tracking-tight text-white">
              InsureTrust
            </span>
            {/* <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300/80">
              Insurance simplified
            </span> */}
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <button
            type="button"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-200/90 hover:text-white"
          >
            Insurance
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          {/* <div
            className="relative"
            onMouseEnter={() => setAdvisorOpen(true)}
            onMouseLeave={() => setAdvisorOpen(false)}
          >
            <button
              type="button"
              className="inline-flex text-[13px]  text-slate-200/90 hover:text-white items-center gap-1 rounded-full  px-3 py-1 text-[13px] font-semibold  shadow-sm "
            >
              Insurance Advisors
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {advisorOpen && (
              <div className="absolute left-0 top-10 z-30 w-72 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white py-2 text-xs text-slate-800 shadow-xl">
                {advisorLinks.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/advisors/${item.slug}`}
                    className="block px-4 py-2.5 text-left text-[12px] hover:bg-slate-50"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div> */}
          <button
            type="button"
            className="text-[13px] font-medium text-slate-200/90 hover:text-white"
          >
            Renew
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-slate-200/90 hover:text-white"
          >
            Support
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-slate-200/90 hover:text-white"
          >
            News
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
         <button
            type="button"
            className="hidden text-xs font-medium text-slate-300 hover:text-white md:inline-flex"
          >
            Track &amp; Policy Download
          </button>
        </div>

        <div className="flex items-center gap-4">
         
          {user ? (
            <>
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-100 shadow-soft backdrop-blur-glass hover:border-brand-400/60 hover:bg-brand-500/10"
              >
                <User className="h-3.5 w-3.5" />
                <span className="max-w-[120px] truncate">
                  {user.displayName || user.phoneNumber || 'My Profile'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-3 py-1.5 text-xs font-semibold text-white shadow-soft hover:shadow-glass-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/80"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-4 py-1.5 text-xs font-semibold text-white shadow-soft hover:bg-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/80"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Login
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;



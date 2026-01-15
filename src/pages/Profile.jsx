import { motion } from 'framer-motion';
import { pageTransition, fadeInCard } from '../motion/variants.js';
import { useAuth } from '../context/AuthContext.jsx';

function Profile() {
  const { user } = useAuth();

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-1 flex-col gap-6"
    >
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-white md:text-2xl">Profile</h1>
        <p className="text-sm text-slate-300 md:text-base">
          Manage your account details and security preferences.
        </p>
      </header>

      <motion.div
        variants={fadeInCard}
        className="space-y-3 rounded-[24px] border border-white/10 bg-slate-900/80 p-4 text-xs text-slate-200 shadow-soft backdrop-blur-glass md:p-5 md:text-sm"
      >
        <div>
          <p className="text-xs font-medium text-slate-400">Name</p>
          <p className="mt-0.5">
            {user?.displayName || 'Not provided (login via phone)'}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-400">Email</p>
          <p className="mt-0.5">{user?.email || 'Not linked'}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-400">Phone</p>
          <p className="mt-0.5">{user?.phoneNumber || 'Not linked'}</p>
        </div>
        <p className="pt-1 text-[11px] text-slate-400 md:text-xs">
          In a production setup, you can extend this profile with KYC verification,
          nominee details and address information stored in a secure database.
        </p>
      </motion.div>
    </motion.div>
  );
}

export default Profile;



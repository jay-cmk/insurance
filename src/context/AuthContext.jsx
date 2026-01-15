import { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth, googleProvider, setupRecaptcha } from '../lib/firebase.js';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [phoneConfirmation, setPhoneConfirmation] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  };

  const sendOtpToPhone = async (phoneNumber, recaptchaId = 'recaptcha-container') => {
    const confirmationResult = await setupRecaptcha(recaptchaId, phoneNumber);
    setPhoneConfirmation(confirmationResult);
    return confirmationResult;
  };

  const verifyOtp = async (code) => {
    if (!phoneConfirmation) {
      throw new Error('OTP not requested. Please request an OTP first.');
    }
    const result = await phoneConfirmation.confirm(code);
    setPhoneConfirmation(null);
    return result.user;
  };

  const logout = () => signOut(auth);

  const value = {
    user,
    loading,
    loginWithGoogle,
    sendOtpToPhone,
    verifyOtp,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}



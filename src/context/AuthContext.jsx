import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, firebaseConfigurado } from '../firebase/config';

const AuthContext = createContext(null);

const exigirFirebase = () => {
  if (!firebaseConfigurado) throw new Error('auth/sin-configurar');
};

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargandoSesion, setCargandoSesion] = useState(firebaseConfigurado);

  useEffect(() => {
    if (!firebaseConfigurado) return undefined;
    return onAuthStateChanged(auth, (user) => {
      setUsuario(user ? { email: user.email, nombre: user.displayName } : null);
      setCargandoSesion(false);
    });
  }, []);

  const registrar = async (nombre, email, password) => {
    exigirFirebase();
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: nombre });
    setUsuario({ email: user.email, nombre });
  };

  const iniciarSesion = async (email, password) => {
    exigirFirebase();
    await signInWithEmailAndPassword(auth, email, password);
  };

  const cerrarSesion = async () => {
    exigirFirebase();
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ usuario, cargandoSesion, registrar, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

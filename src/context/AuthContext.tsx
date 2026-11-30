import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  updateProfile,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db } from '@/config/firebase';
import { UserProfile } from '@/types';

interface User {
  uid: string;
  email: string | null;
}

interface AuthContextType {
  user: User | null;
  /** users/{uid}: display name and the linked player */
  profile: UserProfile | null;
  isAuthenticated: boolean;
  /** Has a doc in `admins/{uid}`. Updates live when another admin grants/revokes it. */
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (email: string, password: string, displayName: string) => Promise<boolean>;
  signInWithGoogle: () => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
  updateDisplayName: (displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
  error: string | null;
  info: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const errorMessage = (err: unknown): string => {
  const code = (err as { code?: string })?.code ?? '';
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found'))
    return 'Невірний email або пароль';
  if (code.includes('email-already-in-use')) return 'Акаунт з таким email вже існує. Спробуйте увійти';
  if (code.includes('weak-password')) return 'Пароль занадто простий (мінімум 6 символів)';
  if (code.includes('invalid-email')) return 'Невірний формат email';
  if (code.includes('too-many-requests')) return 'Забагато спроб. Спробуйте пізніше';
  if (code.includes('popup-closed-by-user') || code.includes('cancelled-popup-request')) return '';
  if (code.includes('operation-not-allowed')) return 'Цей спосіб входу ще не увімкнено адміністратором';
  if (code.includes('unauthorized-domain')) return 'Вхід через Google не дозволено на цьому домені';
  return 'Не вдалося виконати дію. Спробуйте ще раз';
};

/** Creates users/{uid} on first sign-in (also for accounts that existed before registration). */
const ensureProfile = async (fbUser: FirebaseUser, displayName?: string) => {
  const ref = doc(db, 'users', fbUser.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return;
  const name = (displayName || fbUser.displayName || fbUser.email?.split('@')[0] || 'Гравець').slice(0, 60);
  await setDoc(ref, { email: fbUser.email ?? null, displayName: name, createdAt: Date.now() });
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let unsubAdmin: (() => void) | undefined;
    let unsubProfile: (() => void) | undefined;

    const unsubscribe = onAuthStateChanged(auth, async firebaseUser => {
      unsubAdmin?.();
      unsubProfile?.();
      setIsLoading(true);

      if (!firebaseUser) {
        setUser(null);
        setProfile(null);
        setIsAdmin(false);
        setIsLoading(false);
        return;
      }

      setUser({ uid: firebaseUser.uid, email: firebaseUser.email });
      try {
        await ensureProfile(firebaseUser);
      } catch (err) {
        console.error('Error creating user profile:', err);
      }

      let adminKnown = false;
      let profileKnown = false;
      const done = () => adminKnown && profileKnown && setIsLoading(false);

      unsubAdmin = onSnapshot(
        doc(db, 'admins', firebaseUser.uid),
        snap => {
          setIsAdmin(snap.exists());
          adminKnown = true;
          done();
        },
        err => {
          console.error('Error checking admin status:', err);
          setIsAdmin(false);
          adminKnown = true;
          done();
        }
      );
      unsubProfile = onSnapshot(
        doc(db, 'users', firebaseUser.uid),
        snap => {
          setProfile(snap.exists() ? ({ uid: snap.id, ...snap.data() } as UserProfile) : null);
          profileKnown = true;
          done();
        },
        err => {
          console.error('Error loading profile:', err);
          profileKnown = true;
          done();
        }
      );
    });

    return () => {
      unsubscribe();
      unsubAdmin?.();
      unsubProfile?.();
    };
  }, []);

  const run = async (fn: () => Promise<unknown>): Promise<boolean> => {
    setError(null);
    setInfo(null);
    try {
      await fn();
      return true;
    } catch (err) {
      const message = errorMessage(err);
      if (message) setError(message);
      return false;
    }
  };

  const signIn = (email: string, password: string) =>
    run(() => signInWithEmailAndPassword(auth, email, password));

  const signUp = (email: string, password: string, displayName: string) =>
    run(async () => {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName });
      await ensureProfile(cred.user, displayName);
    });

  const signInWithGoogle = () => run(() => signInWithPopup(auth, new GoogleAuthProvider()));

  const resetPassword = async (email: string) => {
    const ok = await run(() => sendPasswordResetEmail(auth, email));
    if (ok) setInfo('Лист для відновлення пароля надіслано на пошту');
    return ok;
  };

  const updateDisplayName = async (displayName: string) => {
    if (!user) return;
    await setDoc(doc(db, 'users', user.uid), { displayName: displayName.trim().slice(0, 60) }, { merge: true });
  };

  const signOut = async () => {
    setError(null);
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const value: AuthContextType = {
    user,
    profile,
    isAuthenticated: !!user,
    isAdmin,
    isLoading,
    signIn,
    signUp,
    signInWithGoogle,
    resetPassword,
    updateDisplayName,
    signOut,
    error,
    info,
    clearError: () => {
      setError(null);
      setInfo(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

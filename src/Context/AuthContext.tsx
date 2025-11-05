import { createContext, PropsWithChildren, useEffect, useState } from "react";
import { User } from "../types/users";
import * as firebase from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";

type AuthContextProps = {
  createAccount: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (userData: Partial<User>) => Promise<void>;
  user?: User;
  loading: boolean;
};

const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User>();
  const [loading, setLoading] = useState(true);

  const createAccount = async (email: string, password: string) => {
    const cred = await firebase.createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    // Cria documento básico do usuário no Firestore
    try {
      const uid = cred.user.uid;
      const userRef = doc(db, "users", uid);
      await setDoc(
        userRef,
        {
          email,
          firstName: "",
          lastName: "",
          username: "",
          address: "",
        },
        { merge: true }
      );
    } catch (e) {
      console.warn(
        "Conta criada, mas falhou ao inicializar perfil no Firestore:",
        e
      );
    }
  };

  const login = async (email: string, password: string) => {
    await firebase.signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await firebase.signOut(auth);
  };

  const updateUserProfile = async (userData: Partial<User>) => {
    if (!auth.currentUser) {
      throw new Error("Usuário não autenticado");
    }

    const userRef = doc(db, "users", auth.currentUser.uid);

    // Atualiza os dados no Firestore
    await setDoc(userRef, userData, { merge: true });

    // Atualiza o estado local
    setUser(
      (prevUser) =>
        ({
          ...prevUser,
          ...userData,
        } as User)
    );
  };

  const loadUserProfile = async (uid: string, email: string | null) => {
    try {
      const userRef = doc(db, "users", uid);
      const userDoc = await getDoc(userRef);

      if (userDoc.exists()) {
        setUser({ email, ...userDoc.data() } as User);
      } else {
        // Se não existe perfil, cria um básico
        setUser({ email });
      }
    } catch (error) {
      console.error("Erro ao carregar perfil:", error);
      setUser({ email });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const subscriber = firebase.onAuthStateChanged(auth, (user) => {
      if (user) {
        loadUserProfile(user.uid, user.email);
      } else {
        setUser(undefined);
        setLoading(false);
      }
    });
    return subscriber;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        createAccount,
        login,
        logout,
        updateUserProfile,
        user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, AuthContext };

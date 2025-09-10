import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";

type AuthContextType = {
  currentUser: User | null;
  register: (user: User) => boolean;
  login: (userName: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  register: () => false,
  login: () => false,
  logout: () => {},
});

const USERS_KEY = "forum-users";

function loadUsers(): User[] {
  const data = localStorage.getItem(USERS_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as User[];
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(loadUsers());
  }, []);

  const register = (user: User) => {
    if (users.find((u) => u.userName === user.userName)) {
      return false;
    }

    const newUser: User = {
      ...user,
      id: Date.now(),
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    saveUsers(updatedUsers);
    setCurrentUser(newUser);
    return true;
  };
  const login = (userName: string, password: string) => {
    const user = users.find(
      (u) => u.userName === userName && u.password === password
    );
    if (!user) {
      return false;
    }
    setCurrentUser(user);
    return true;
  };
  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

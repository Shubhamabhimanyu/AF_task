import { createContext, useState, useContext, ReactNode } from "react";

type User = { email: string; password?:string; name: string };

interface UserContextType {
  user: User | null;
  setUser: (u: User | null) => void;
  users: User[];
  addUser: (u: User) => void;
}

const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
  users: [],
  addUser: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([
    { email: "demo@example.com", password: "password123", name: "Demo User" },
    { email: "test@user.com", password: "testpass", name: "Test User" },
  ]);

  const addUser = (newUser: User) => {
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser); 
  };

  return (
    <UserContext.Provider value={{ user, setUser, users, addUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);

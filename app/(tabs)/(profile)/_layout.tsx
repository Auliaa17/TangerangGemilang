import { Stack } from 'expo-router';
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type PropsWithChildren,
} from 'react';
import { getMe, type AuthUser } from '../../../services/auth';

type ProfileContextValue = {
  user: AuthUser | null;
  loading: boolean;
  refresh: () => Promise<void>;
};

export const ProfileContext = createContext<ProfileContextValue>({
  user: null,
  loading: true,
  refresh: async () => {},
});

export function useProfile() {
  return useContext(ProfileContext);
}

function ProfileProvider({ children }: PropsWithChildren<{}>) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMe();
      setUser(res.user);
    } catch {
      // backend offline atau belum login — set null, tidak crash
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return (
    <ProfileContext.Provider value={{ user, loading, refresh }}>
      {children}
    </ProfileContext.Provider>
  );
}

export default function ProfileLayout() {
  return (
    <ProfileProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ProfileProvider>
  );
}

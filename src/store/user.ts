import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type UserStateFields = {
  token?: string;
  refreshToken?: string;
  refreshTokenExpiration?: number;
};

type UserState = UserStateFields & {
  setUser: (data: UserStateFields) => void;
  clearUser: () => void;
};

const initialState: UserStateFields = {
  token: undefined,
  refreshToken: undefined,
  refreshTokenExpiration: undefined,
};

export const useUserStore = create<UserState>()(
  persist(
    set => ({
      ...initialState,
      setUser: data =>
        set(state => ({
          ...state,
          ...data,
        })),
      clearUser: () => set({ ...initialState }),
    }),
    {
      name: 'user-storage',
    },
  ),
);

import {create} from "zustand";
import axios from 'axios';


export interface User {
    id: number;
    name: string;
    email: string;
}

interface UserState {
    users: User[];
    fetchUsers: () => Promise<void>;
    addUser: (user: User) => void;
    updateUser: (id: number, updated: Partial<User>) => void;
    deleteUser: (id: number) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
    users: [],
    fetchUsers: async () => {
        try {
            const res = await axios.get<User[]>('/data.json'); // dummy API
            set({ users: res.data });
        } catch (err) {
            console.error(err);
        }
    },
    addUser: (user) => {
        set({ users: [...get().users, user] })
    },
    updateUser: (id, updated) =>{
        const newUsers = get().users.map((u) =>
            u.id === id ? { ...u, ...updated } : u
        );
        set({ users: newUsers });
    },
    deleteUser: (id) =>
        set({ users: get().users.filter((u) => u.id !== id) }),
}));
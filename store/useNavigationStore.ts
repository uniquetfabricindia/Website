import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface HistoryItem {
    path: string;
    name: string;
}

interface NavigationState {
    history: HistoryItem[];
    pushHistory: (path: string, name: string) => void;
    getPreviousPage: () => HistoryItem | null;
}

export const useNavigationStore = create<NavigationState>()(
    persist(
        (set, get) => ({
            history: [{ path: '/', name: 'Home' }],
            pushHistory: (path, name) => {
                const currentHistory = get().history;
                // Avoid duplicates if navigating to same page or back-to-back
                if (currentHistory[currentHistory.length - 1]?.path === path) return;

                // Keep only last 5 items
                const newHistory = [...currentHistory, { path, name }].slice(-5);
                set({ history: newHistory });
            },
            getPreviousPage: () => {
                const history = get().history;
                if (history.length < 2) return null;
                return history[history.length - 2];
            },
        }),
        {
            name: 'navigation-history',
        }
    )
);

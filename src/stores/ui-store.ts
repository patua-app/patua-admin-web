"use client";

import { create } from "zustand";

interface AdminUiState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useAdminUiStore = create<AdminUiState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));

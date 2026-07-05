import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    activeSection: 'landing',
    sidebarOpen: true,
    notification: null,
    theme: 'dark',
  },
  reducers: {
    setActiveSection: (state, action) => { state.activeSection = action.payload; },
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
    setSidebarOpen: (state, action) => { state.sidebarOpen = action.payload; },
    showNotification: (state, action) => { state.notification = action.payload; },
    clearNotification: (state) => { state.notification = null; },
  },
});

export const { setActiveSection, toggleSidebar, setSidebarOpen, showNotification, clearNotification } = uiSlice.actions;
export default uiSlice.reducer;

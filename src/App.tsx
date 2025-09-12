import React from 'react';
import { ChatProvider } from './contexts/ChatContext';
import { DashboardLayout } from './components/Dashboard/DashboardLayout';

function App() {
  return (
    <ChatProvider>
      <DashboardLayout />
    </ChatProvider>
  );
}

export default App;
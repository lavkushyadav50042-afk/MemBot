import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import CommandPalette from '../ui/CommandPalette';
import ToastContainer from '../ui/ToastContainer';
import { useApp } from '../../context/AppContext';
import { Plus } from 'lucide-react';

const AppLayout: React.FC = () => {
  const { addToast } = useApp();
  const navigate = useNavigate();

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Topbar />
        <main className="page-content page-enter">
          <Outlet />
        </main>
      </div>

      {/* Global overlays */}
      <CommandPalette />
      <ToastContainer />

      {/* FAB */}
      <button
        className="fab tooltip"
        data-tooltip="New Conversation"
        onClick={() => {
          navigate('/chat');
          addToast({ type: 'success', title: '✨ New conversation ready!' });
        }}
      >
        <Plus size={22} color="white" />
      </button>
    </div>
  );
};

export default AppLayout;

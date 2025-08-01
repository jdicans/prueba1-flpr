import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Reservations from './components/Reservations';
import RestaurantAdmin from './components/RestaurantAdmin';
import Discovery from './components/Discovery';
import Reviews from './components/Reviews';
import Analytics from './components/Analytics';
import Integrations from './components/Integrations';
import AdminPanel from './components/AdminPanel';

function App() {
  const [activeModule, setActiveModule] = useState('dashboard');

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard />;
      case 'reservations':
        return <Reservations />;
      case 'restaurant-admin':
        return <RestaurantAdmin />;
      case 'discovery':
        return <Discovery />;
      case 'reviews':
        return <Reviews />;
      case 'analytics':
        return <Analytics />;
      case 'integrations':
        return <Integrations />;
      case 'admin-panel':
        return <AdminPanel />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
      <main className="flex-1 ml-64">
        <div className="p-8">
          {renderActiveModule()}
        </div>
      </main>
    </div>
  );
}

export default App;
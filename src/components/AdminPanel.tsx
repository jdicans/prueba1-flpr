import React, { useState } from 'react';
import { Users, Shield, Settings, Key, Globe, Bell, Database, Activity } from 'lucide-react';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('users');

  const tabs = [
    { id: 'users', label: 'Usuarios', icon: Users },
    { id: 'roles', label: 'Roles y Permisos', icon: Shield },
    { id: 'system', label: 'Sistema', icon: Settings },
    { id: 'security', label: 'Seguridad', icon: Key }
  ];

  const users = [
    {
      id: 1,
      name: 'Carlos Rodríguez',
      email: 'carlos@restaurante.com',
      role: 'Propietario',
      restaurant: 'La Tavola Italiana',
      status: 'active',
      lastLogin: '2024-01-15 14:30'
    },
    {
      id: 2,
      name: 'María González',
      email: 'maria@restaurante.com',
      role: 'Gerente',
      restaurant: 'La Tavola Italiana',
      status: 'active',
      lastLogin: '2024-01-15 12:15'
    },
    {
      id: 3,
      name: 'Juan Pérez',
      email: 'juan@sushizen.com',
      role: 'Propietario',
      restaurant: 'Sushi Zen',  
      status: 'inactive',
      lastLogin: '2024-01-10 18:45'
    }
  ];

  const roles = [
    {
      id: 1,
      name: 'Propietario',
      description: 'Acceso completo a todas las funcionalidades',
      permissions: ['read', 'write', 'delete', 'admin'],
      users: 45
    },
    {
      id: 2,
      name: 'Gerente',
      description: 'Gestión de reservas y personal',
      permissions: ['read', 'write'],
      users: 123
    },
    {
      id: 3,
      name: 'Empleado',
      description: 'Solo visualización de reservas',
      permissions: ['read'],
      users: 287
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Panel de Administración</h1>
        <p className="text-gray-500 mt-1">Gestión avanzada del sistema y usuarios</p>
      </div>

      {/* Métricas del sistema */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">455</div>
          <div className="text-sm text-gray-600">Usuarios Activos</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Globe className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">1,247</div>
          <div className="text-sm text-gray-600">Restaurantes</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Activity className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">99.9%</div>
          <div className="text-sm text-gray-600">Uptime</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Database className="w-6 h-6 text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">2.4TB</div>
          <div className="text-sm text-gray-600">Datos Almacenados</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {/* Navegación por pestañas */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Gestión de Usuarios</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Nuevo Usuario
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Usuario</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Rol</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Restaurante</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Estado</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Último Acceso</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                            {user.role}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-900">{user.restaurant}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 text-sm font-medium rounded-full ${
                            user.status === 'active' 
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {user.status === 'active' ? 'Activo' : 'Inactivo'}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-500 text-sm">{user.lastLogin}</td>
                        <td className="py-4 px-4">
                          <div className="flex gap-2">
                            <button className="text-blue-600 hover:text-blue-700 text-sm">
                              Editar
                            </button>
                            <button className="text-red-600 hover:text-red-700 text-sm">
                              Suspender
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'roles' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Roles y Permisos</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Nuevo Rol
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {roles.map((role) => (
                  <div key={role.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">{role.name}</h4>
                      <span className="text-sm text-gray-500">{role.users} usuarios</span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4">{role.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <p className="text-sm font-medium text-gray-700">Permisos:</p>
                      <div className="flex flex-wrap gap-1">
                        {role.permissions.map((permission) => (
                          <span
                            key={permission}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                          >
                            {permission}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button className="flex-1 text-blue-600 border border-blue-600 py-1 px-3 rounded text-sm hover:bg-blue-50">
                        Editar
                      </button>
                      <button className="text-red-600 border border-red-600 py-1 px-3 rounded text-sm hover:bg-red-50">
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Configuración del Sistema</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">Notificaciones</h4>
                      <Bell className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Configurar notificaciones del sistema
                    </p>
                    <button className="text-blue-600 hover:text-blue-700 text-sm">
                      Configurar →
                    </button>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">Base de Datos</h4>
                      <Database className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Mantenimiento y respaldos
                    </p>
                    <button className="text-blue-600 hover:text-blue-700 text-sm">
                      Administrar →
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">Rendimiento</h4>
                      <Activity className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Monitoreo del sistema
                    </p>
                    <button className="text-blue-600 hover:text-blue-700 text-sm">
                      Ver métricas →
                    </button>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">Configuración Global</h4>
                      <Globe className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Ajustes generales de la plataforma
                    </p>
                    <button className="text-blue-600 hover:text-blue-700 text-sm">
                      Editar →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Configuración de Seguridad</h3>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-yellow-600" />
                  <span className="font-medium text-yellow-900">Seguridad Avanzada</span>
                </div>
                <p className="text-yellow-800 text-sm">
                  Configuraciones de seguridad para administradores del sistema.
                  Requiere permisos especiales para modificar.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm font-medium text-gray-700">
                        Autenticación de dos factores obligatoria
                      </span>
                    </label>
                  </div>

                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm font-medium text-gray-700">
                        Logging de actividad avanzado
                      </span>
                    </label>
                  </div>

                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm font-medium text-gray-700">
                        Restricción por IP
                      </span>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tiempo de sesión (minutos)
                    </label>
                    <input
                      type="number"
                      defaultValue="120"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Intentos de login permitidos
                    </label>
                    <input
                      type="number"
                      defaultValue="5"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                  Guardar Configuración
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
import React, { useState } from 'react';
import { Store, Clock, Users, ChefHat, MapPin, Phone, Camera, Save } from 'lucide-react';

const RestaurantAdmin: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Perfil', icon: Store },
    { id: 'schedule', label: 'Horarios', icon: Clock },
    { id: 'capacity', label: 'Aforo', icon: Users },
    { id: 'menu', label: 'Menú', icon: ChefHat },
    { id: 'staff', label: 'Personal', icon: Users }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Administración del Restaurante</h1>
        <p className="text-gray-500 mt-1">Gestiona la configuración y el perfil de tu restaurante</p>
      </div>

      {/* Navegación por pestañas */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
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
          {activeTab === 'profile' && <ProfileTab />}
          {activeTab === 'schedule' && <ScheduleTab />}
          {activeTab === 'capacity' && <CapacityTab />}
          {activeTab === 'menu' && <MenuTab />}
          {activeTab === 'staff' && <StaffTab />}
        </div>
      </div>
    </div>
  );
};

const ProfileTab = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre del Restaurante
          </label>
          <input
            type="text"
            defaultValue="La Tavola Italiana"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción
          </label>
          <textarea
            rows={4}
            defaultValue="Auténtica cocina italiana en el corazón de la ciudad. Ingredientes frescos y recetas tradicionales."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de Cocina
          </label>
          <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Italiana</option>
            <option>Española</option>
            <option>Francesa</option>
            <option>Asiática</option>
            <option>Mediterránea</option>
          </select>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Dirección
          </label>
          <input
            type="text"
            defaultValue="Calle Mayor 123, Madrid"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Phone className="w-4 h-4 inline mr-1" />
            Teléfono
          </label>
          <input
            type="tel"
            defaultValue="+34 911 234 567"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rango de Precios
          </label>
          <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>€ - Económico (10-20€)</option>
            <option>€€ - Moderado (20-40€)</option>
            <option>€€€ - Caro (40-60€)</option>
            <option>€€€€ - Muy caro (+60€)</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Camera className="w-4 h-4 inline mr-1" />
            Imagen Principal
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Arrastra una imagen o haz clic para seleccionar</p>
          </div>
        </div>
      </div>
    </div>
    
    <div className="flex justify-end">
      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
        <Save className="w-4 h-4" />
        Guardar Cambios
      </button>
    </div>
  </div>
);

const ScheduleTab = () => {
  const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Horarios de Apertura</h3>
      
      <div className="space-y-4">
        {days.map((day) => (
          <div key={day} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="w-24 font-medium text-gray-700">{day}</div>
            
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm text-gray-600">Abierto</span>
            </label>
            
            <div className="flex items-center gap-2">
              <input
                type="time"
                defaultValue="12:00"
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              />
              <span className="text-gray-500">-</span>
              <input
                type="time"
                defaultValue="16:00"
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <input
                type="time"
                defaultValue="19:00"
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              />
              <span className="text-gray-500">-</span>
              <input
                type="time"
                defaultValue="00:00"
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              />
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-end">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Save className="w-4 h-4" />
          Guardar Horarios
        </button>
      </div>
    </div>
  );
};

const CapacityTab = () => (
  <div className="space-y-6">
    <h3 className="text-lg font-semibold text-gray-900">Configuración de Aforo</h3>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Capacidad Total
          </label>
          <input
            type="number"
            defaultValue="80"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mesas para 2 personas
          </label>
          <input
            type="number"
            defaultValue="8"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mesas para 4 personas
          </label>
          <input
            type="number"
            defaultValue="12"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mesas para 6 personas
          </label>
          <input
            type="number"
            defaultValue="6"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mesas para 8+ personas
          </label>
          <input
            type="number"
            defaultValue="2"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tiempo promedio por mesa (minutos)
          </label>
          <input
            type="number"
            defaultValue="90"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
    
    <div className="flex justify-end">
      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
        <Save className="w-4 h-4" />
        Guardar Configuración
      </button>
    </div>
  </div>
);

const MenuTab = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold text-gray-900">Gestión del Menú</h3>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
        Agregar Plato
      </button>
    </div>
    
    {/* Estadísticas del menú */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-blue-600 mb-1">47</div>
        <div className="text-sm text-gray-600">Platos Activos</div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-green-600 mb-1">8</div>
        <div className="text-sm text-gray-600">Categorías</div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-orange-600 mb-1">€24</div>
        <div className="text-sm text-gray-600">Precio Promedio</div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-purple-600 mb-1">12</div>
        <div className="text-sm text-gray-600">Platos del Día</div>
      </div>
    </div>

    {/* Filtros y búsqueda */}
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
            <option>Todas las categorías</option>
            <option>Entrantes</option>
            <option>Principales</option>
            <option>Postres</option>
            <option>Bebidas</option>
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
            <option>Todos los estados</option>
            <option>Disponible</option>
            <option>Agotado</option>
            <option>Inactivo</option>
          </select>
        </div>
        
        <div className="flex-1 min-w-64">
          <input
            type="text"
            placeholder="Buscar platos..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
      </div>
    </div>

    {/* Lista de platos */}
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="divide-y divide-gray-200">
        {[
          {
            id: 1,
            name: 'Pasta Carbonara',
            category: 'Principales',
            price: '€18.50',
            description: 'Pasta fresca con panceta, huevo, parmesano y pimienta negra',
            status: 'available',
            orders: 89,
            image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          {
            id: 2,
            name: 'Pizza Margherita',
            category: 'Principales',
            price: '€16.00',
            description: 'Base de tomate, mozzarella fresca, albahaca y aceite de oliva',
            status: 'available',
            orders: 76,
            image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          {
            id: 3,
            name: 'Tiramisú',
            category: 'Postres',
            price: '€8.50',
            description: 'Postre tradicional italiano con café, mascarpone y cacao',
            status: 'out_of_stock',
            orders: 45,
            image: 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          {
            id: 4,
            name: 'Antipasto Misto',
            category: 'Entrantes',
            price: '€14.00',
            description: 'Selección de embutidos, quesos y aceitunas italianas',
            status: 'available',
            orders: 38,
            image: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=100'
          }
        ].map((dish) => (
          <div key={dish.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{dish.name}</h4>
                    <p className="text-sm text-gray-500">{dish.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{dish.price}</p>
                    <p className="text-sm text-gray-500">{dish.orders} pedidos</p>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-3">{dish.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                    dish.status === 'available' 
                      ? 'bg-green-100 text-green-800'
                      : dish.status === 'out_of_stock'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {dish.status === 'available' ? 'Disponible' : 
                     dish.status === 'out_of_stock' ? 'Agotado' : 'Inactivo'}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200 transition-colors">
                      Editar
                    </button>
                    <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm hover:bg-gray-200 transition-colors">
                      Duplicar
                    </button>
                    {dish.status === 'out_of_stock' && (
                      <button className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200 transition-colors">
                        Reponer
                      </button>
                    )}
                    <button className="bg-red-100 text-red-600 px-3 py-1 rounded text-sm hover:bg-red-200 transition-colors">
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Gestión de categorías */}
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-gray-900">Categorías del Menú</h4>
        <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors">
          Nueva Categoría
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { name: 'Entrantes', count: 8, color: 'bg-blue-100 text-blue-800' },
          { name: 'Principales', count: 18, color: 'bg-green-100 text-green-800' },
          { name: 'Postres', count: 12, color: 'bg-purple-100 text-purple-800' },
          { name: 'Bebidas', count: 9, color: 'bg-orange-100 text-orange-800' }
        ].map((category, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 text-center">
            <h5 className="font-medium text-gray-900 mb-2">{category.name}</h5>
            <span className={`px-2 py-1 text-sm font-medium rounded-full ${category.color}`}>
              {category.count} platos
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const StaffTab = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold text-gray-900">Gestión del Personal</h3>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
        Agregar Empleado
      </button>
    </div>
    
    {/* Estadísticas del personal */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-blue-600 mb-1">24</div>
        <div className="text-sm text-gray-600">Empleados Activos</div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-green-600 mb-1">18</div>
        <div className="text-sm text-gray-600">En Turno Hoy</div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-orange-600 mb-1">6</div>
        <div className="text-sm text-gray-600">Departamentos</div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-purple-600 mb-1">€2,840</div>
        <div className="text-sm text-gray-600">Nómina Semanal</div>
      </div>
    </div>

    {/* Filtros */}
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex flex-wrap items-center gap-4">
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
          <option>Todos los departamentos</option>
          <option>Cocina</option>
          <option>Servicio</option>
          <option>Bar</option>
          <option>Administración</option>
        </select>
        
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
          <option>Todos los estados</option>
          <option>Activo</option>
          <option>Inactivo</option>
          <option>Vacaciones</option>
        </select>
        
        <div className="flex-1 min-w-64">
          <input
            type="text"
            placeholder="Buscar empleados..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
      </div>
    </div>

    {/* Lista de empleados */}
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="divide-y divide-gray-200">
        {[
          {
            id: 1,
            name: 'Marco Rossi',
            position: 'Chef Ejecutivo',
            department: 'Cocina',
            email: 'marco@restaurant.com',
            phone: '+34 666 123 456',
            status: 'active',
            schedule: 'Mañana',
            salary: '€3,200',
            startDate: '2022-03-15',
            avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          {
            id: 2,
            name: 'Sofia García',
            position: 'Jefa de Sala',
            department: 'Servicio',
            email: 'sofia@restaurant.com',
            phone: '+34 666 789 012',
            status: 'active',
            schedule: 'Noche',
            salary: '€2,400',
            startDate: '2021-09-20',
            avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          {
            id: 3,
            name: 'Carlos Mendoza',
            position: 'Camarero Senior',
            department: 'Servicio',
            email: 'carlos@restaurant.com',
            phone: '+34 666 345 678',
            status: 'vacation',
            schedule: 'Tarde',
            salary: '€1,800',
            startDate: '2023-01-10',
            avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100'
          },
          {
            id: 4,
            name: 'Elena Martín',
            position: 'Sous Chef',
            department: 'Cocina',
            email: 'elena@restaurant.com',
            phone: '+34 666 901 234',
            status: 'active',
            schedule: 'Mañana',
            salary: '€2,600',
            startDate: '2022-11-05',
            avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100'
          }
        ].map((employee) => (
          <div key={employee.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-16 h-16 object-cover rounded-full"
              />
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{employee.name}</h4>
                    <p className="text-sm text-gray-500">{employee.position} • {employee.department}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{employee.salary}</p>
                    <p className="text-sm text-gray-500">Turno {employee.schedule}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <span>{employee.email}</span>
                  <span>•</span>
                  <span>{employee.phone}</span>
                  <span>•</span>
                  <span>Desde {new Date(employee.startDate).toLocaleDateString('es-ES')}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                    employee.status === 'active' 
                      ? 'bg-green-100 text-green-800'
                      : employee.status === 'vacation'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {employee.status === 'active' ? 'Activo' : 
                     employee.status === 'vacation' ? 'Vacaciones' : 'Inactivo'}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-200 transition-colors">
                      Ver Perfil
                    </button>
                    <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm hover:bg-gray-200 transition-colors">
                      Horarios
                    </button>
                    <button className="bg-green-100 text-green-600 px-3 py-1 rounded text-sm hover:bg-green-200 transition-colors">
                      Nómina
                    </button>
                    <button className="bg-red-100 text-red-600 px-3 py-1 rounded text-sm hover:bg-red-200 transition-colors">
                      Editar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Gestión de turnos */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-4">Turnos de Hoy</h4>
        
        <div className="space-y-3">
          {[
            { shift: 'Mañana (09:00-17:00)', employees: 8, color: 'bg-blue-100 text-blue-800' },
            { shift: 'Tarde (17:00-01:00)', employees: 12, color: 'bg-green-100 text-green-800' },
            { shift: 'Noche (01:00-09:00)', employees: 4, color: 'bg-purple-100 text-purple-800' }
          ].map((shift, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{shift.shift}</p>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${shift.color}`}>
                  {shift.employees} empleados
                </span>
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm">
                Ver detalles
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-4">Departamentos</h4>
        
        <div className="space-y-3">
          {[
            { name: 'Cocina', employees: 8, manager: 'Marco Rossi' },
            { name: 'Servicio', employees: 10, manager: 'Sofia García' },
            { name: 'Bar', employees: 4, manager: 'Luis Torres' },
            { name: 'Administración', employees: 2, manager: 'Ana López' }
          ].map((dept, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{dept.name}</p>
                <p className="text-sm text-gray-500">{dept.employees} empleados • {dept.manager}</p>
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm">
                Gestionar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default RestaurantAdmin;
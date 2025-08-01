import React, { useState } from 'react';
import { MapPin, Search, Star, Filter, Heart, Clock, DollarSign, Users } from 'lucide-react';

const Discovery: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'italian', label: 'Italiana' },
    { id: 'spanish', label: 'Española' },
    { id: 'asian', label: 'Asiática' },
    { id: 'mexican', label: 'Mexicana' },
    { id: 'french', label: 'Francesa' }
  ];

  const restaurants = [
    {
      id: 1,
      name: 'La Tavola Italiana',
      category: 'italian',
      rating: 4.8,
      reviews: 342,
      priceRange: '€€€',
      distance: '0.8 km',
      estimatedTime: '45 min',
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=400',
      tags: ['Romántico', 'Terraza', 'Wifi'],
      promoted: true
    },
    {
      id: 2,
      name: 'Sushi Zen',
      category: 'asian',
      rating: 4.6,
      reviews: 189,
      priceRange: '€€€€',
      distance: '1.2 km',
      estimatedTime: '30 min',
      image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=400',
      tags: ['Fresco', 'Moderno', 'Parking'],
      promoted: false
    },
    {
      id: 3,
      name: 'El Rincón Español',
      category: 'spanish',
      rating: 4.7,
      reviews: 256,
      priceRange: '€€',
      distance: '0.5 km',
      estimatedTime: '25 min',
      image: 'https://images.pexels.com/photos/544557/pexels-photo-544557.jpeg?auto=compress&cs=tinysrgb&w=400',
      tags: ['Tradicional', 'Familiar', 'Tapas'],
      promoted: false
    }
  ];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || restaurant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Descubrimiento de Restaurantes</h1>
        <p className="text-gray-500 mt-1">Explora y gestiona el directorio de restaurantes</p>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar restaurantes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
          
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            Más Filtros
          </button>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <MapPin className="w-4 h-4" />
            Cerca de mí
          </button>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">1,247</div>
          <div className="text-sm text-gray-600">Restaurantes Activos</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">89%</div>
          <div className="text-sm text-gray-600">Disponibilidad</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-yellow-600 mb-2">4.6</div>
          <div className="text-sm text-gray-600">Rating Promedio</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-2">156</div>
          <div className="text-sm text-gray-600">Nuevos Esta Semana</div>
        </div>
      </div>

      {/* Lista de restaurantes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRestaurants.map((restaurant) => (
          <div key={restaurant.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
            {restaurant.promoted && (
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-medium px-3 py-1">
                ⭐ DESTACADO
              </div>
            )}
            
            <div className="relative">
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-48 object-cover"
              />
              <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors">
                <Heart className="w-4 h-4 text-gray-400 hover:text-red-500" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{restaurant.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-900">{restaurant.rating}</span>
                      <span className="text-sm text-gray-500">({restaurant.reviews})</span>
                    </div>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-gray-600">{restaurant.priceRange}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {restaurant.distance}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {restaurant.estimatedTime}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {restaurant.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-2">
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  Ver Perfil
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Reservar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mapa de calor de ubicaciones */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución Geográfica</h3>
        <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <MapPin className="w-12 h-12 mx-auto mb-2" />
            <p>Mapa interactivo de restaurantes</p>
            <p className="text-sm">Próximamente disponible</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discovery;
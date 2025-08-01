import React, { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, ThumbsDown, Eye, AlertTriangle, Clock, Filter } from 'lucide-react';

const Reviews: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'Todas', count: 342 },
    { id: 'pending', label: 'Pendientes', count: 12 },
    { id: 'approved', label: 'Aprobadas', count: 298 },
    { id: 'flagged', label: 'Reportadas', count: 8 }
  ];

  const reviews = [
    {
      id: 1,
      customer: 'María González',
      rating: 5,
      date: '2024-01-14',
      status: 'approved',
      comment: 'Experiencia increíble. La comida estaba deliciosa, especialmente la pasta carbonara. El servicio fue excepcional y el ambiente muy acogedor. Definitivamente volveremos pronto.',
      restaurant: 'La Tavola Italiana',
      helpful: 23,
      reported: false
    },
    {
      id: 2,
      customer: 'Carlos Ruiz',
      rating: 4,
      date: '2024-01-13',
      status: 'pending',
      comment: 'Buena comida y servicio, aunque tuvimos que esperar un poco más de lo esperado. El precio es justo para la calidad ofrecida.',
      restaurant: 'El Rincón Español',
      helpful: 8,
      reported: false
    },
    {
      id: 3,
      customer: 'Ana Martínez',
      rating: 2,
      date: '2024-01-12',
      status: 'flagged',
      comment: 'La comida llegó fría y el servicio fue muy lento. No cumplió nuestras expectativas.',
      restaurant: 'Sushi Zen',
      helpful: 5,
      reported: true
    }
  ];

  const filteredReviews = reviews.filter(review => {
    if (selectedFilter === 'all') return true;
    return review.status === selectedFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'flagged':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return 'Aprobada';
      case 'pending':
        return 'Pendiente';
      case 'flagged':
        return 'Reportada';
      default:
        return status;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Reseñas</h1>
        <p className="text-gray-500 mt-1">Modera y gestiona las reseñas de tus restaurantes</p>
      </div>

      {/* Métricas generales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-yellow-600 mb-2">4.6</div>
          <div className="text-sm text-gray-600">Rating Promedio</div>
          <div className="flex justify-center mt-2">
            {renderStars(5)}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">342</div>
          <div className="text-sm text-gray-600">Total Reseñas</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">87%</div>
          <div className="text-sm text-gray-600">Reseñas Positivas</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-orange-600 mb-2">12</div>
          <div className="text-sm text-gray-600">Pendientes Moderación</div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="font-medium text-gray-700">Filtrar por:</span>
          </div>
          
          <div className="flex gap-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lista de reseñas */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Reseñas {selectedFilter !== 'all' && `(${filters.find(f => f.id === selectedFilter)?.label})`}
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredReviews.map((review) => (
            <div key={review.id} className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{review.customer}</h3>
                      <p className="text-sm text-gray-500">{review.restaurant}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(review.status)}`}>
                        {getStatusText(review.status)}
                      </span>
                      
                      {review.reported && (
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-500">•</span>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      {new Date(review.date).toLocaleDateString('es-ES')}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{review.comment}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="w-4 h-4" />
                        {review.helpful} útiles
                      </div>
                      <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                        <Eye className="w-4 h-4" />
                        Ver completa
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {review.status === 'pending' && (
                        <>
                          <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors">
                            Aprobar
                          </button>
                          <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors">
                            Rechazar
                          </button>
                        </>
                      )}
                      
                      {review.status === 'flagged' && (
                        <>
                          <button className="bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700 transition-colors">
                            Revisar
                          </button>
                          <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors">
                            Eliminar
                          </button>
                        </>
                      )}
                      
                      <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm hover:bg-gray-200 transition-colors">
                        Responder
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Distribución de calificaciones */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Distribución de Calificaciones</h3>
        
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map(stars => {
            const percentage = stars === 5 ? 60 : stars === 4 ? 25 : stars === 3 ? 10 : stars === 2 ? 3 : 2;
            
            return (
              <div key={stars} className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm font-medium">{stars}</span>
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                </div>
                
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-yellow-400 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                
                <div className="w-12 text-sm text-gray-600 text-right">
                  {percentage}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
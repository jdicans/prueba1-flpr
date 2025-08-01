import React from 'react';
import { TrendingUp, Users, Calendar, Star, DollarSign, Clock } from 'lucide-react';
import MetricCard from './common/MetricCard';
import ChartCard from './common/ChartCard';

const Dashboard: React.FC = () => {
  const metrics = [
    {
      title: 'Reservas de Hoy',
      value: '47',
      change: '+12%',
      trend: 'up' as const,
      icon: Calendar,
      color: 'blue'
    },
    {
      title: 'Ingresos del Mes',
      value: '$24,580',
      change: '+8.2%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Calificación Promedio',
      value: '4.8',
      change: '+0.3',
      trend: 'up' as const,
      icon: Star,
      color: 'yellow'
    },
    {
      title: 'Clientes Activos',
      value: '1,247',
      change: '+15%',
      trend: 'up' as const,
      icon: Users,
      color: 'purple'
    }
  ];

  const reservationData = [
    { day: 'Lun', reservas: 32 },
    { day: 'Mar', reservas: 28 },
    { day: 'Mié', reservas: 45 },
    { day: 'Jue', reservas: 38 },
    { day: 'Vie', reservas: 62 },
    { day: 'Sáb', reservas: 78 },
    { day: 'Dom', reservas: 55 }
  ];

  const recentReservations = [
    { id: 1, customer: 'María González', time: '19:30', people: 4, status: 'confirmed' },
    { id: 2, customer: 'Carlos Ruiz', time: '20:00', people: 2, status: 'pending' },
    { id: 3, customer: 'Ana Martínez', time: '20:30', people: 6, status: 'confirmed' },
    { id: 4, customer: 'Luis Torres', time: '21:00', people: 3, status: 'confirmed' }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Resumen general de tu restaurante</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          Última actualización: hace 2 minutos
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gráfico de reservas */}
        <ChartCard
          title="Reservas de la Semana"
          data={reservationData}
          dataKey="reservas"
          color="#2563EB"
        />

        {/* Reservas recientes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Reservas Recientes</h3>
          <div className="space-y-4">
            {recentReservations.map((reservation) => (
              <div key={reservation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{reservation.customer}</p>
                    <p className="text-sm text-gray-500">{reservation.people} personas</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{reservation.time}</p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                    reservation.status === 'confirmed' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {reservation.status === 'confirmed' ? 'Confirmada' : 'Pendiente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alertas y notificaciones */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-center gap-3 mb-3">
          <TrendingUp className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-blue-900">Insights del Día</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-blue-800">
            <strong>Peak Hour:</strong> 20:30 - 21:30 con 78% de ocupación
          </div>
          <div className="text-blue-800">
            <strong>Mesa más solicitada:</strong> Mesa para 4 personas
          </div>
          <div className="text-blue-800">
            <strong>Tendencia:</strong> +23% reservas vs. semana anterior
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import React, { useState } from 'react';
import { BarChart3, TrendingUp, Calendar, Users, DollarSign, Clock, ArrowUp, ArrowDown } from 'lucide-react';

const Analytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const periods = [
    { id: 'week', label: 'Esta Semana' },
    { id: 'month', label: 'Este Mes' },
    { id: 'quarter', label: 'Este Trimestre' },
    { id: 'year', label: 'Este Año' }
  ];

  const kpis = [
    {
      title: 'Ingresos',
      value: '$24,580',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Reservas',
      value: '342',
      change: '+8.2%',
      trend: 'up',
      icon: Calendar,
      color: 'blue'
    },
    {
      title: 'Ocupación Promedio',
      value: '78%',
      change: '+5.1%',
      trend: 'up',
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Tiempo Promedio Mesa',
      value: '89 min',
      change: '-3.2%',
      trend: 'down',
      icon: Clock,
      color: 'orange'
    }
  ];

  const weeklyData = [
    { day: 'Lun', reservas: 32, ingresos: 2840, ocupacion: 65 },
    { day: 'Mar', reservas: 28, ingresos: 2520, ocupacion: 58 },
    { day: 'Mié', reservas: 45, ingresos: 3960, ocupacion: 78 },
    { day: 'Jue', reservas: 38, ingresos: 3420, ocupacion: 72 },
    { day: 'Vie', reservas: 62, ingresos: 5580, ocupacion: 89 },
    { day: 'Sáb', reservas: 78, ingresos: 7020, ocupacion: 95 },
    { day: 'Dom', reservas: 55, ingresos: 4950, ocupacion: 82 }
  ];

  const topDishes = [
    { name: 'Pasta Carbonara', orders: 89, revenue: '$1,780' },
    { name: 'Pizza Margherita', orders: 76, revenue: '$1,520' },
    { name: 'Risotto ai Funghi', orders: 65, revenue: '$1,625' },
    { name: 'Tiramisú', orders: 45, revenue: '$450' },
    { name: 'Antipasto Misto', orders: 38, revenue: '$570' }
  ];

  const customerInsights = [
    { segment: 'Clientes VIP', count: 156, percentage: 23 },
    { segment: 'Familias', count: 298, percentage: 44 },
    { segment: 'Parejas', count: 187, percentage: 28 },
    { segment: 'Grupos grandes', count: 34, percentage: 5 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analítica y Métricas</h1>
          <p className="text-gray-500 mt-1">Dashboard completo del rendimiento de tu restaurante</p>
        </div>
        
        <div className="flex items-center gap-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {periods.map(period => (
              <option key={period.id} value={period.id}>
                {period.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPIs principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          const TrendIcon = kpi.trend === 'up' ? ArrowUp : ArrowDown;
          const trendColor = kpi.trend === 'up' ? 'text-green-600' : 'text-red-600';
          
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${kpi.color}-100`}>
                  <Icon className={`w-6 h-6 text-${kpi.color}-600`} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${trendColor}`}>
                  <TrendIcon className="w-4 h-4" />
                  {kpi.change}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</h3>
                <p className="text-gray-600 text-sm">{kpi.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de rendimiento semanal */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Rendimiento Semanal</h3>
          
          <div className="space-y-4">
            {weeklyData.map((day, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700">{day.day}</span>
                  <div className="flex items-center gap-4 text-gray-600">
                    <span>{day.reservas} reservas</span>
                    <span>${day.ingresos}</span>
                    <span>{day.ocupacion}%</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="flex-1 bg-blue-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(day.reservas / 80) * 100}%` }}
                    />
                  </div>
                  <div className="flex-1 bg-green-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${(day.ingresos / 8000) * 100}%` }}
                    />
                  </div>
                  <div className="flex-1 bg-purple-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: `${day.ocupacion}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span>Reservas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <span>Ingresos</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
              <span>Ocupación</span>
            </div>
          </div>
        </div>

        {/* Top platos */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Platos Más Populares</h3>
          
          <div className="space-y-4">
            {topDishes.map((dish, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{dish.name}</p>
                    <p className="text-sm text-gray-500">{dish.orders} pedidos</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{dish.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Análisis de clientes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Segmentación de Clientes</h3>
          
          <div className="space-y-4">
            {customerInsights.map((segment, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-blue-600 rounded-full" style={{ 
                    backgroundColor: `hsl(${index * 60}, 70%, 50%)` 
                  }}></div>
                  <span className="text-gray-700">{segment.segment}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-900 font-medium">{segment.count}</span>
                  <span className="text-gray-500 text-sm">({segment.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparativa temporal */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Comparativa Mensual</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Mes Actual</p>
                <p className="text-2xl font-bold text-gray-900">$24,580</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Mes Anterior</p>
                <p className="text-xl font-semibold text-gray-700">$21,850</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-700">Crecimiento del 12.5%</span>
              </div>
              <p className="text-sm text-gray-600">
                Tu restaurante ha superado el rendimiento del mes anterior. 
                Los fines de semana muestran el mejor desempeño.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Mejor día</p>
                <p className="font-semibold text-gray-900">Sábado ($7,020)</p>
              </div>
              <div>
                <p className="text-gray-600">Hora pico</p>
                <p className="font-semibold text-gray-900">20:30 - 21:30</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
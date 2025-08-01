import React, { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, Plus, Search, Filter, X, Check } from 'lucide-react';

const Reservations: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showNewReservation, setShowNewReservation] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    date: new Date().toISOString().split('T')[0],
    time: '',
    people: 2,
    table: '',
    notes: '',
    specialRequests: {
      wheelchair: false,
      highChair: false,
      quiet: false,
      window: false,
      birthday: false,
      anniversary: false
    }
  });

  const reservations = [
    {
      id: 1,
      customer: 'María González',
      email: 'maria@email.com',
      phone: '+34 666 123 456',
      date: '2024-01-15',
      time: '19:30',
      people: 4,
      status: 'confirmed',
      table: 'Mesa 5',
      notes: 'Aniversario de boda'
    },
    {
      id: 2,
      customer: 'Carlos Ruiz',
      email: 'carlos@email.com',
      phone: '+34 666 789 012',
      date: '2024-01-15',
      time: '20:00',
      people: 2,
      status: 'pending',
      table: 'Mesa 12',
      notes: 'Primera cita'
    },
    {
      id: 3,
      customer: 'Ana Martínez',
      email: 'ana@email.com',
      phone: '+34 666 345 678',
      date: '2024-01-15',
      time: '20:30',
      people: 6,
      status: 'confirmed',
      table: 'Mesa 8',
      notes: 'Cena de empresa'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmada';
      case 'pending':
        return 'Pendiente';
      case 'cancelled':
        return 'Cancelada';
      default:
        return status;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSpecialRequestChange = (request: string) => {
    setFormData(prev => ({
      ...prev,
      specialRequests: {
        ...prev.specialRequests,
        [request]: !prev.specialRequests[request as keyof typeof prev.specialRequests]
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para crear la reserva
    console.log('Nueva reserva:', formData);
    setShowNewReservation(false);
    // Reset form
    setFormData({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      date: new Date().toISOString().split('T')[0],
      time: '',
      people: 2,
      table: '',
      notes: '',
      specialRequests: {
        wheelchair: false,
        highChair: false,
        quiet: false,
        window: false,
        birthday: false,
        anniversary: false
      }
    });
  };

  const availableTables = [
    { id: 'mesa-1', name: 'Mesa 1', capacity: 2, location: 'Ventana' },
    { id: 'mesa-2', name: 'Mesa 2', capacity: 2, location: 'Interior' },
    { id: 'mesa-5', name: 'Mesa 5', capacity: 4, location: 'Terraza' },
    { id: 'mesa-8', name: 'Mesa 8', capacity: 6, location: 'Privado' },
    { id: 'mesa-12', name: 'Mesa 12', capacity: 2, location: 'Bar' },
    { id: 'mesa-15', name: 'Mesa 15', capacity: 8, location: 'Salón Principal' }
  ];

  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00',
    '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Reservas</h1>
          <p className="text-gray-500 mt-1">Administra todas las reservas de tu restaurante</p>
        </div>
        <button
          onClick={() => setShowNewReservation(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nueva Reserva
        </button>
      </div>

      {/* Filtros y búsqueda */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex items-center gap-2 flex-1 min-w-64">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre o teléfono..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            Filtros
          </button>
        </div>
      </div>

      {/* Lista de reservas */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Reservas para {new Date(selectedDate).toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {reservations.map((reservation) => (
            <div key={reservation.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-semibold text-gray-900">{reservation.customer}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {reservation.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {reservation.people} personas
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {reservation.phone}
                      </div>
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {reservation.email}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Mesa: {reservation.table}</p>
                    {reservation.notes && (
                      <p className="text-sm text-gray-600 italic">Nota: {reservation.notes}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(reservation.status)}`}>
                    {getStatusText(reservation.status)}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    {reservation.status === 'pending' && (
                      <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors">
                        Confirmar
                      </button>
                    )}
                    <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm hover:bg-gray-200 transition-colors">
                      Editar
                    </button>
                    <button className="bg-red-100 text-red-600 px-3 py-1 rounded text-sm hover:bg-red-200 transition-colors">
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Estadísticas del día */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">47</div>
          <div className="text-sm text-gray-600">Total Reservas</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">42</div>
          <div className="text-sm text-gray-600">Confirmadas</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-yellow-600 mb-2">5</div>
          <div className="text-sm text-gray-600">Pendientes</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-2">156</div>
          <div className="text-sm text-gray-600">Total Comensales</div>
        </div>
      </div>

      {/* Modal para Nueva Reserva */}
      {showNewReservation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h2 className="text-xl font-semibold text-gray-900">Nueva Reserva</h2>
              <button
                onClick={() => setShowNewReservation(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Información del Cliente */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Información del Cliente</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ej: María González"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      name="customerPhone"
                      value={formData.customerPhone}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="+34 666 123 456"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="customerEmail"
                      value={formData.customerEmail}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="maria@email.com"
                    />
                  </div>
                </div>
              </div>

              {/* Detalles de la Reserva */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Detalles de la Reserva</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Fecha *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Hora *
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Seleccionar hora</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Users className="w-4 h-4 inline mr-1" />
                      Comensales *
                    </label>
                    <select
                      name="people"
                      value={formData.people}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {[1,2,3,4,5,6,7,8,9,10,11,12].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'persona' : 'personas'}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Selección de Mesa */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Selección de Mesa</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {availableTables
                    .filter(table => table.capacity >= formData.people)
                    .map(table => (
                    <label
                      key={table.id}
                      className={`relative flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                        formData.table === table.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="table"
                        value={table.id}
                        checked={formData.table === table.id}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-gray-900">{table.name}</span>
                          {formData.table === table.id && (
                            <Check className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <div className="text-sm text-gray-500">
                          {table.capacity} personas • {table.location}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
                {availableTables.filter(table => table.capacity >= formData.people).length === 0 && (
                  <p className="text-sm text-red-600 mt-2">
                    No hay mesas disponibles para {formData.people} personas en este horario.
                  </p>
                )}
              </div>

              {/* Solicitudes Especiales */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Solicitudes Especiales</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { key: 'wheelchair', label: 'Acceso para silla de ruedas' },
                    { key: 'highChair', label: 'Silla alta para bebé' },
                    { key: 'quiet', label: 'Mesa tranquila' },
                    { key: 'window', label: 'Mesa junto a ventana' },
                    { key: 'birthday', label: 'Celebración cumpleaños' },
                    { key: 'anniversary', label: 'Aniversario' }
                  ].map(request => (
                    <label
                      key={request.key}
                      className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.specialRequests[request.key as keyof typeof formData.specialRequests]}
                        onChange={() => handleSpecialRequestChange(request.key)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{request.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Notas Adicionales */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notas Adicionales
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Alergias, preferencias dietéticas, ocasión especial..."
                />
              </div>

              {/* Botones de Acción */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowNewReservation(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Crear Reserva
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reservations;
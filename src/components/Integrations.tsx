import React, { useState } from 'react';
import { Code, Globe, Smartphone, Zap, Settings, Copy, Eye, ExternalLink } from 'lucide-react';

const Integrations: React.FC = () => {
  const [selectedIntegration, setSelectedIntegration] = useState('widget');

  const integrations = [
    { id: 'widget', label: 'Widget Web', icon: Code },
    { id: 'api', label: 'API REST', icon: Zap },
    { id: 'webhook', label: 'Webhooks', icon: Settings },
    { id: 'mobile', label: 'SDK Mobile', icon: Smartphone }
  ];

  const widgetCode = `<!-- TABI Reservation Widget -->
<script src="https://api.tabi.com/widget.js"></script>
<div id="tabi-widget" 
     data-restaurant-id="12345"
     data-theme="modern"
     data-language="es">
</div>
<script>
  TabiWidget.init({
    containerId: 'tabi-widget',
    restaurantId: '12345',
    primaryColor: '#2563EB',
    borderRadius: '8px'
  });
</script>`;

  const apiExample = `// Crear una nueva reserva
fetch('https://api.tabi.com/v1/reservations', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    restaurant_id: '12345',
    customer_name: 'Juan Pérez',
    customer_email: 'juan@email.com',
    date: '2024-01-20',
    time: '20:00',
    party_size: 4,
    notes: 'Mesa cerca de la ventana'
  })
})
.then(response => response.json())
.then(data => console.log(data));`;

  const webhookConfig = `{
  "events": [
    "reservation.created",
    "reservation.confirmed",
    "reservation.cancelled",
    "review.created"
  ],
  "url": "https://tu-sitio.com/webhook/tabi",
  "secret": "tu_secret_key_aqui"
}`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Integraciones y APIs</h1>
        <p className="text-gray-500 mt-1">Conecta TABI con tu sitio web y aplicaciones</p>
      </div>

      {/* Estadísticas de uso */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">3</div>
          <div className="text-sm text-gray-600">Integraciones Activas</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">1,247</div>
          <div className="text-sm text-gray-600">Reservas vía Widget</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-2">89</div>
          <div className="text-sm text-gray-600">Llamadas API/día</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-orange-600 mb-2">99.9%</div>
          <div className="text-sm text-gray-600">Uptime</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {/* Navegación por pestañas */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {integrations.map((integration) => {
              const Icon = integration.icon;
              return (
                <button
                  key={integration.id}
                  onClick={() => setSelectedIntegration(integration.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                    selectedIntegration === integration.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {integration.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {selectedIntegration === 'widget' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Widget de Reservas</h3>
                <p className="text-gray-600 mb-4">
                  Integra el widget de reservas en tu sitio web con una simple línea de código.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Configuración</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ID del Restaurante
                      </label>
                      <input
                        type="text"
                        value="12345"
                        readOnly
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tema
                      </label>
                      <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                        <option>Moderno</option>
                        <option>Clásico</option>
                        <option>Minimalista</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Color Principal
                      </label>
                      <input
                        type="color"
                        defaultValue="#2563EB"
                        className="w-full h-10 border border-gray-300 rounded-lg"
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                        <Eye className="w-4 h-4" />
                        Vista Previa
                      </button>
                      <button className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 flex items-center justify-center gap-2">
                        <Copy className="w-4 h-4" />
                        Copiar Código
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Código de Integración</h4>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm font-mono overflow-x-auto">
                    <pre>{widgetCode}</pre>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedIntegration === 'api' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">API REST</h3>
                <p className="text-gray-600 mb-4">
                  Integra TABI directamente con tu aplicación usando nuestra API REST.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-900">Base URL</span>
                </div>
                <code className="text-blue-800">https://api.tabi.com/v1</code>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Autenticación</h4>
                  <div className="space-y-3">
                    <div className="border border-gray-200 rounded-lg p-3">
                      <p className="text-sm font-medium text-gray-700">API Key</p>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="flex-1 bg-gray-100 px-2 py-1 rounded text-sm">
                          sk_live_1234567890abcdef
                        </code>
                        <button className="text-blue-600 hover:text-blue-700">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-600">
                      <p>• Incluye la API key en el header Authorization</p>
                      <p>• Formato: Bearer YOUR_API_KEY</p>
                      <p>• Límite: 1000 requests/hora</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Ejemplo de Uso</h4>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm font-mono overflow-x-auto">
                    <pre>{apiExample}</pre>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Endpoints Principales</h4>
                <div className="space-y-2">
                  {[
                    { method: 'GET', endpoint: '/reservations', description: 'Listar reservas' },
                    { method: 'POST', endpoint: '/reservations', description: 'Crear reserva' },
                    { method: 'PUT', endpoint: '/reservations/{id}', description: 'Actualizar reserva' },
                    { method: 'DELETE', endpoint: '/reservations/{id}', description: 'Cancelar reserva' },
                    { method: 'GET', endpoint: '/restaurants/{id}', description: 'Información del restaurante' },
                    { method: 'GET', endpoint: '/reviews', description: 'Listar reseñas' }
                  ].map((endpoint, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${
                        endpoint.method === 'GET' ? 'bg-green-100 text-green-800' :
                        endpoint.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                        endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {endpoint.method}
                      </span>
                      <code className="flex-1 text-gray-700">{endpoint.endpoint}</code>
                      <span className="text-gray-600 text-sm">{endpoint.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
                  <ExternalLink className="w-4 h-4" />
                  Documentación Completa
                </button>
              </div>
            </div>
          )}

          {selectedIntegration === 'webhook' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Webhooks</h3>
                <p className="text-gray-600 mb-4">
                  Recibe notificaciones en tiempo real cuando ocurran eventos en tu restaurante.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Configurar Webhook</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        URL del Endpoint
                      </label>
                      <input
                        type="url"
                        placeholder="https://tu-sitio.com/webhook/tabi"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Eventos a Suscribir
                      </label>
                      <div className="space-y-2">
                        {[
                          'reservation.created',
                          'reservation.confirmed',
                          'reservation.cancelled',
                          'review.created',
                          'payment.completed'
                        ].map((event) => (
                          <label key={event} className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-sm text-gray-700">{event}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700">
                      Crear Webhook
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Ejemplo de Configuración</h4>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm font-mono overflow-x-auto">
                    <pre>{webhookConfig}</pre>
                  </div>

                  <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h5 className="font-medium text-yellow-900 mb-2">Importante</h5>
                    <ul className="text-sm text-yellow-800 space-y-1">
                      <li>• Los webhooks usan HTTP POST</li>
                      <li>• Incluye firma HMAC para verificación</li>
                      <li>• Reintentos automáticos en caso de fallo</li>
                      <li>• Timeout de 30 segundos</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Webhooks Activos</h4>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                  <p className="text-gray-500">No tienes webhooks configurados</p>
                  <p className="text-sm text-gray-400 mt-1">Crea tu primer webhook para recibir notificaciones en tiempo real</p>
                </div>
              </div>
            </div>
          )}

          {selectedIntegration === 'mobile' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">SDK Mobile</h3>
                <p className="text-gray-600 mb-4">
                  Integra TABI en tu aplicación móvil nativa.
                </p>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                <Smartphone className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
                <h4 className="font-medium text-yellow-900 mb-2">SDK Mobile - Próximamente</h4>
                <p className="text-yellow-800 text-sm">
                  Estamos trabajando en SDKs para iOS y Android. 
                  Mientras tanto, puedes usar nuestra API REST.
                </p>
                <button className="mt-4 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700">
                  Notificarme cuando esté listo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Integrations;
'use client';

import React, { useState, useEffect } from 'react';
import { AlertCircle, Package, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

// Tipos
interface Order {
  id: string;
  cliente: string;
  itens: number;
  status: 'processando' | 'completo' | 'ruptura' | 'cancelado';
  operador: string;
  tempo: string;
  prioridade: 'alta' | 'normal';
}

interface Alert {
  id: number;
  pedido: string;
  produto: string;
  operador: string;
  localizacao: string;
  quantidade: number;
  timestamp: string;
  cliente: string;
}

const LogisticsDashboard = () => {
  const [activeAlerts, setActiveAlerts] = useState<Alert[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [orders, setOrders] = useState<Order[]>([
    { id: '1054', cliente: 'Distribuidora ABC', itens: 12, status: 'processando', operador: 'Marcos', tempo: '15 min', prioridade: 'alta' },
    { id: '1055', cliente: 'Supermercado XYZ', itens: 8, status: 'completo', operador: 'Ana', tempo: '45 min', prioridade: 'normal' },
    { id: '1056', cliente: 'Atacado Ltda', itens: 20, status: 'processando', operador: 'João', tempo: '5 min', prioridade: 'normal' },
    { id: '1057', cliente: 'Varejo S.A.', itens: 15, status: 'processando', operador: 'Maria', tempo: '22 min', prioridade: 'alta' }
  ]);

  const stats = {
    pendentes: orders.filter(o => o.status === 'processando').length,
    completos: orders.filter(o => o.status === 'completo').length,
    rupturas: activeAlerts.length,
    eficiencia: 87
  };

  // Simular ruptura após 3 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      const newAlert: Alert = {
        id: Date.now(),
        pedido: '1054',
        produto: 'Arroz Integral 5kg - SKU: AR-5000',
        operador: 'Marcos',
        localizacao: 'Corredor A - Prateleira 12',
        quantidade: 5,
        timestamp: new Date().toLocaleTimeString(),
        cliente: 'Distribuidora ABC'
      };
      setActiveAlerts([newAlert]);
      setShowToast(true);
      
      setOrders(prev => prev.map(o => 
        o.id === '1054' ? { ...o, status: 'ruptura' as const } : o
      ));

      setTimeout(() => setShowToast(false), 5000);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleResolve = (alertId: number, action: string) => {
    setActiveAlerts(prev => prev.filter(a => a.id !== alertId));
    setSelectedAlert(null);
    setOrders(prev => prev.map(o => 
      o.id === '1054' ? { ...o, status: (action === 'substituir' ? 'processando' : 'cancelado') as 'processando' | 'cancelado' } : o
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-pulse">
          <div className="bg-red-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center space-x-3 border-4 border-red-700">
            <AlertCircle className="w-8 h-8 animate-bounce" />
            <div>
              <p className="font-bold text-lg">⚠️ RUPTURA DETECTADA!</p>
              <p className="text-sm">Pedido #1054 - Ação necessária</p>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Painel de Expedição</h1>
        <p className="text-gray-600">Bem-vindo, Carlos - Supervisor de Expedição</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Pedidos Pendentes</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stats.pendentes}</p>
            </div>
            <Clock className="w-12 h-12 text-blue-500 opacity-80" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Completos Hoje</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stats.completos}</p>
            </div>
            <CheckCircle className="w-12 h-12 text-green-500 opacity-80" />
          </div>
        </div>

        <div className={`bg-white rounded-xl shadow-md p-6 border-l-4 ${stats.rupturas > 0 ? 'border-red-500 animate-pulse' : 'border-gray-300'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Rupturas Ativas</p>
              <p className={`text-3xl font-bold mt-2 ${stats.rupturas > 0 ? 'text-red-600' : 'text-gray-800'}`}>
                {stats.rupturas}
              </p>
            </div>
            <AlertCircle className={`w-12 h-12 opacity-80 ${stats.rupturas > 0 ? 'text-red-500' : 'text-gray-300'}`} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Eficiência</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stats.eficiencia}%</p>
            </div>
            <TrendingUp className="w-12 h-12 text-purple-500 opacity-80" />
          </div>
        </div>
      </div>

      {/* Active Alerts Banner */}
      {activeAlerts.length > 0 && (
        <div className="bg-red-50 border-2 border-red-400 rounded-xl p-4 mb-6 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <span className="font-bold text-red-800">
                {activeAlerts.length} ruptura(s) requer ação imediata!
              </span>
            </div>
            <button 
              onClick={() => setSelectedAlert(activeAlerts[0])}
              className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Resolver Agora
            </button>
          </div>
        </div>
      )}

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="px-6 py-4 bg-gray-100 border-b">
          <h2 className="text-xl font-bold text-gray-800">Pedidos em Tempo Real</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pedido</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Itens</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Operador</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tempo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map(order => (
                <tr key={order.id} className={`${order.status === 'ruptura' ? 'bg-red-50 animate-pulse' : 'hover:bg-gray-50'} transition-colors`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-semibold text-gray-900">#{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-700">{order.cliente}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-700">{order.itens}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-700">{order.operador}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-600 text-sm">{order.tempo}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {order.status === 'processando' && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        Processando
                      </span>
                    )}
                    {order.status === 'completo' && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        Completo
                      </span>
                    )}
                    {order.status === 'ruptura' && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 animate-pulse">
                        ⚠️ Ruptura
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-red-600 text-white px-6 py-4 flex items-center justify-between rounded-t-xl">
              <div className="flex items-center space-x-3">
                <AlertCircle className="w-6 h-6" />
                <h3 className="text-xl font-bold">Ruptura de Estoque - Ação Necessária</h3>
              </div>
              <button onClick={() => setSelectedAlert(null)} className="text-white hover:text-gray-200">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Alert Info */}
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-sm text-gray-600 mb-1">Detectado em: {selectedAlert.timestamp}</p>
                <p className="text-lg font-bold text-gray-800">Pedido #{selectedAlert.pedido}</p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Cliente</p>
                  <p className="font-semibold text-gray-800">{selectedAlert.cliente}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Operador Responsável</p>
                  <p className="font-semibold text-gray-800">{selectedAlert.operador}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-500 mb-1">Produto em Falta</p>
                  <p className="font-semibold text-gray-800">{selectedAlert.produto}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Quantidade Necessária</p>
                  <p className="font-semibold text-gray-800">{selectedAlert.quantidade} unidades</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Localização Esperada</p>
                  <p className="font-semibold text-gray-800">{selectedAlert.localizacao}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t pt-6 space-y-3">
                <p className="font-semibold text-gray-800 mb-4">Como deseja resolver?</p>
                
                <button 
                  onClick={() => handleResolve(selectedAlert.id, 'substituir')}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Package className="w-5 h-5" />
                  <span>Substituir Produto (Similar Disponível)</span>
                </button>

                <button 
                  onClick={() => handleResolve(selectedAlert.id, 'reposicao')}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Solicitar Reposição Urgente</span>
                </button>

                <button 
                  onClick={() => handleResolve(selectedAlert.id, 'cancelar')}
                  className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <XCircle className="w-5 h-5" />
                  <span>Cancelar Item do Pedido</span>
                </button>

                <button 
                  onClick={() => setSelectedAlert(null)}
                  className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Fechar (Resolver Depois)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogisticsDashboard;
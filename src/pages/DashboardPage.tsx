import { useState, useEffect } from 'react';
import type { Client, ServiceOrder } from '../types';
import { getClients } from '../services/clientService';
import { getServiceOrders, deleteServiceOrder } from '../services/serviceOrderService';
import { ServiceCard } from '../components/ServiceCard';

export const DashboardPage = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [clientsData, ordersData] = await Promise.all([
        getClients(),
        getServiceOrders(),
      ]);
      setClients(clientsData);
      setOrders(ordersData);
    } catch (error) {
      console.error("Failed to load dashboard data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleDeleteOrder = async (id: number) => {
    if (!confirm("Deseja excluir esta ordem de serviço?")) return;
    try {
      await deleteServiceOrder(id);
      setOrders(orders.filter(o => o.id !== id));
    } catch (error) {
      console.error("Failed to delete order", error);
    }
  };

  const totalClients = clients.length;
  const totalOrders = orders.length;
  const openOrders = orders.filter(o => o.status === 'open').length;

  if (loading) {
    return <p className="text-gray-500 text-center py-8">Carregando dashboard...</p>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Total de Clientes</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{totalClients}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Total de Ordens</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{totalOrders}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Ordens Em Aberto</p>
          <p className="text-3xl font-bold text-yellow-600 mt-2">{openOrders}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Ordens de Serviço Recentes</h3>
        
        {orders.length === 0 ? (
          <p className="text-gray-400 text-center py-4">Nenhuma ordem de serviço encontrada.</p>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <ServiceCard 
                key={order.id} 
                order={order} 
                onDelete={handleDeleteOrder} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
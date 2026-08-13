import { useState, useEffect } from 'react';
import type { ServiceOrder } from '../types';
import { getServiceOrders, deleteServiceOrder } from '../services/serviceOrderService';
import { NewServiceForm } from '../components/NewServiceForm';
import { ServiceCard } from '../components/ServiceCard';

export const ServiceOrdersPage = () => {
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [loading, setLoading] = useState(true);

  // busca as ordens de serviço da API
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getServiceOrders();
      setOrders(data);
    } catch (error) {
      console.error("Failed to load service orders", error);
    } finally {
      setLoading(false);
    }
  };

  // carrega as ordens assim que a página é aberta
  useEffect(() => {
    fetchOrders();
  }, []);

  // exclui uma ordem de serviço
  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir esta ordem de serviço?")) return;
    
    try {
      await deleteServiceOrder(id);
      setOrders(orders.filter(order => order.id !== id));
    } catch (error) {
      console.error("Failed to delete service order", error);
      alert("Erro ao excluir a ordem de serviço.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Gestão de Ordens de Serviço</h2>
      </div>

      {/* formulário de Criação */}
      <NewServiceForm onSuccess={fetchOrders} />

      {/* lista de Ordens de Serviço */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Service Orders List</h3>

        {loading ? (
          <p className="text-gray-500 text-center py-4">Carregando ordens de serviço...</p>
        ) : orders.length === 0 ? (
          <p className="text-gray-400 text-center py-4">Nenhuma ordem de serviço cadastrada no momento.</p>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <ServiceCard 
                key={order.id} 
                order={order} 
                onDelete={handleDelete} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
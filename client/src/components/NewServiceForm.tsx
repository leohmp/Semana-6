import { useState, useEffect } from 'react';
import type { Client, CreateServiceOrderData } from '../types';
import { getClients } from '../services/clientService';
import { createServiceOrder } from '../services/serviceOrderService';

interface NewServiceFormProps {
  onSuccess: () => void; 
}

export const NewServiceForm = ({ onSuccess }: NewServiceFormProps) => {
  // guardar os dados da API e do formulario
  const [clients, setClients] = useState<Client[]>([]);
  const [clientId, setClientId] = useState('');
  const [device, setDevice] = useState('');
  const [issue, setIssue] = useState('');
  

  // busca os clientes na API 
  useEffect(() => {
    const loadClients = async () => {
      try {
        const data = await getClients();
        setClients(data);
      } catch (error) {
        console.error("Failed to load clients", error);
      }
    };
    loadClients();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newOrder: CreateServiceOrderData = {
        clientId: Number(clientId),
        device: device,
        issue: issue,
      };

      await createServiceOrder(newOrder);

      setClientId('');
      setDevice('');
      setIssue('');


      onSuccess();
    } catch (error) {
      console.error("Falha ao criar a ordem de serviço", error);
      alert("Erro ao criar Ordem de Serviço. Verifique os dados.");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">Nova Ordem de Serviço</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Cliente</label>
          <select
            required
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-blue-500 focus:ring-blue-500 bg-white"
          >
            <option value="" disabled>Selecione um cliente...</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>
                {client.name} ({client.phone})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Modelo do Aparelho</label>
          <input
            type="text"
            required
            value={device}
            onChange={(e) => setDevice(e.target.value)}
            className="w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Defeito Relatado</label>
          <textarea
            required
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            className="w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-blue-500 focus:ring-blue-500"
            rows={3}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-900 text-white px-4 py-2 rounded-md transition font-medium mt-2"
        >
          Salvar
        </button>
      </form>
    </div>
  );
};
import type { ServiceOrder } from '../types';

interface ServiceCardProps {
  order: ServiceOrder;
  onDelete: (id: number) => void;
}

export const ServiceCard = ({ order, onDelete }: ServiceCardProps) => {
 const getStatusBadge = (status: string) => {
  return (
    <span className="px-2.5 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full">
      {status === 'open' ? 'Aberto' : status}
    </span>
  );
};

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex justify-between items-start hover:shadow-md transition">
      <div className="space-y-2">
        <div className="flex items-center space-x-3">
          <h4 className="text-lg font-bold text-gray-800">{order.device}</h4>
          {getStatusBadge(order.status)}
        </div>
        
        <p className="text-sm text-gray-600">
          <span className="font-medium text-gray-700">Defeito:</span> {order.issue}
        </p>

        <p className="text-xs text-gray-400">
          ID do Cliente vinculado: #{order.clientId} | Criado em: {new Date(order.created_at).toLocaleDateString('pt-BR')}
        </p>
      </div>

      <button
        onClick={() => onDelete(order.id)}
        className="text-red-500 hover:text-red-700 font-medium px-3 py-1 rounded border"
      >
        Excluir
      </button>
    </div>
  );
};
import type { ServiceOrder } from '../types';

interface ServiceCardProps {
  order: ServiceOrder;
  onDelete: (id: number) => void;
}

export const ServiceCard = ({ order, onDelete }: ServiceCardProps) => {
  const getStatusBadge = (status: string) => {
    let colorClasses = '';
    let translatedStatus = status;

    // a cor e a tradução sao definidas baseada no status recebido da API
    switch (status) {
      case 'open':
        colorClasses = 'bg-yellow-100 text-yellow-800';
        translatedStatus = 'Aberto';
        break;
      case 'in_progress': 
        colorClasses = 'bg-blue-100 text-blue-800';
        translatedStatus = 'Em Andamento';
        break;
      case 'completed': 
        colorClasses = 'bg-green-100 text-green-800';
        translatedStatus = 'Concluído';
        break;
      case 'cancelled': 
        colorClasses = 'bg-red-100 text-red-800';
        translatedStatus = 'Cancelado';
        break;
      default:
        colorClasses = 'bg-gray-100 text-gray-800';
        break;
    }

    return (
      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${colorClasses}`}>
        {translatedStatus}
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
          ID do Cliente vinculado: #{order.client_id} | Criado em: {new Date(order.created_at).toLocaleDateString('pt-BR')}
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
import { useState, useEffect } from 'react';
import type { Client, CreateClientData } from '../types';
import { getClients, createClient, deleteClient } from '../services/clientService';

export const ClientsPage = () => {
  
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true); 

 
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  
  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    setIsLoading(true);
    try {
      const data = await getClients();
      setClients(data);
    } catch (error) {
      console.error("Falha ao buscar clientes", error);
    } finally {
      setIsLoading(false); // vai desligar o loading independentemente de dar erro ou sucesso
    }
  };

  //(POST)
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault(); // impede o navegador de recarregar a página no submit
    try {
      const newClientData: CreateClientData = { name, phone, email };
      const createdClient = await createClient(newClientData);
      
      
      setClients((prev) => [...prev, createdClient]);
      
      // vai limpar os inputs do formulário
      setName('');
      setPhone('');
      setEmail('');
    } catch (error) {
      console.error("Falha ao criar cliente", error);
    }
  };

  //(DELETE)
  const handleDelete = async (id: number) => {
    try {
      await deleteClient(id);
      setClients((prev) => prev.filter(client => client.id !== id));
    } catch (error) {
      console.error("Falha ao deletar cliente", error);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">Gestão de Clientes</h2>

      {/* formulário */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Add Novo Cliente</h3>
        <form onSubmit={handleCreate} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-600">Nome</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-600">Telefone</label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-600">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="bg-emerald-900 text-white px-6 py-2 rounded-md transition"
          >
            Salvar
          </button>
        </form>
      </section>

      {/* lista */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
         <h3 className="text-xl font-semibold mb-4 text-gray-700">Lista de Clientes</h3>
         
         {isLoading ? (
           <div className="text-center py-8 text-gray-500 animate-pulse">
              Carregando clientes...
           </div>
         ) : clients.length === 0 ? (
           <div className="text-center py-8 text-gray-500">
              Nenhum cliente encontrado.
           </div>
         ) : (
           <ul className="divide-y divide-gray-100">
             {clients.map(client => (
               <li key={client.id} className="py-4 flex justify-between items-center hover:bg-gray-50 transition px-2 rounded">
                 <div>
                   <p className="font-semibold text-gray-800">{client.name}</p>
                   <p className="text-sm text-gray-500">{client.email} | {client.phone}</p>
                 </div>
                 <button
                   onClick={() => handleDelete(client.id)}
                   className="text-red-500 hover:text-red-700 font-medium px-3 py-1 rounded border"
                 >
                   Excluir
                 </button>
               </li>
             ))}
           </ul>
         )}
      </section>
    </div>
  );
};
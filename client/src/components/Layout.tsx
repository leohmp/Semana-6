import { Link, Outlet } from 'react-router';

export const Layout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* menu lateral  */}
      <aside className="w-64 bg-emerald-900 text-white flex flex-col">
        <div className="p-6 border-b border-b-emerald-50">
          <h1 className="text-2xl font-bold text-emerald-50">iRepair</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link 
            to="/" 
            className="block px-4 py-2"
          >
            Dashboard
          </Link>
          <Link 
            to="/clients" 
            className="block px-4 py-2"
          >
            Clientes
          </Link>
          <Link 
            to="/service-orders" 
            className="block px-4 py-2"
          >
            Ordens de Serviço
          </Link>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <Outlet /> 
      </main>
    </div>
  );
};
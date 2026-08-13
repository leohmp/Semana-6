import { BrowserRouter, Routes, Route } from 'react-router'; 
import { Layout } from './components/Layout';
import { ClientsPage } from './pages/ClientsPage';
import { ServiceOrdersPage } from './pages/ServiceOrdersPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPages';
import { PrivateRoute } from './components/PrivateRoute'; 

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route 
          path="/" 
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="service-orders" element={<ServiceOrdersPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
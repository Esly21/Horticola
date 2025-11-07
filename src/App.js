
import './App.css';
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import Layout from "./layout";
import Dashboard from "./pages/Dashboard";
import Cultivos from "./pages/Cultivos";
import Siembras from "./pages/Siembras";
import Monitoreo from "./pages/Monitoreo";
import Alertas from "./pages/Alertas";
import Reporte from "./pages/Reportes";
import Configuracion from "./pages/Configuracion";
import Login from "./pages/login";
import Register from './pages/Registrer';
/*function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/cultivos" element={<Cultivos />} />
          <Route path="/siembras" element={<Siembras />} />
          <Route path="/monitoreo" element={<Monitoreo />} />
          <Route path="/alertas" element={<Alertas />} />
          <Route path="/reportes" element={<Reportes />} />
          <Route path="/configuracion" element={<Configuracion />} />
        </Routes>
      </Layout>
    </Router>
  );
}
export default App;*/



export default function App() {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (isAuthLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <Router>
      {user ? (
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/cultivos" element={<Cultivos />} />
            <Route path="/siembras" element={<Siembras />} />
            <Route path="/monitoreo" element={<Monitoreo />} />
            <Route path="/alertas" element={<Alertas />} />
            <Route path="/reportes" element={<Reporte />} />
            <Route path="/configuracion" element={<Configuracion />} />
          </Routes>
        </Layout>
      ) : (
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/*<Route path="/forgot-password" element={<ForgotPassword />} />*/}
        </Routes>
      )}
    </Router>
  );
}

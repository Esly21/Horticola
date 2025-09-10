
import './App.css';
import Layout from './layout';
import Dashboard from './pages/Dashboard';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Cultivos from './pages/Cultivos';
import Monitoreo from './pages/Monitoreo';
import Configuracion from './pages/Configuracion';
import Reportes from './pages/Reportes';
import Siembras from './pages/Siembras';
import Alertas from './pages/Alertas';
function App() {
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
export default App;

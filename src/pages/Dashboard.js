
import React, { useState, useEffect } from "react";
/*import { 
  Siembra, 
  Cultivo, 
  Cosecha, 
  Alerta, 
  VariableAmbiental,
  AsignaSiembra,
  User as UserEntity
} from "./entities/all";*/
import { 
  /*TrendingUp, 
  Sprout, 
  AlertTriangle, 
  Droplets, 
  Thermometer,
  Sun,*/
  Calendar,
  //DollarSign
} from "lucide-react";
//import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
//import { Badge } from "./components/ui/badge";

import StatsOverview from "../../../horticola/src/components/dashboard/StatsOverview";
import ActiveSiembras from "../../../horticola/src/components/dashboard/ActiveSiembras";
import EnvironmentMonitor from "../../../horticola/src/components/dashboard/EnvironmentMonitor";
import RecentAlerts from "../../../horticola/src/components/dashboard/RecentAlerts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSiembras: 0,
    siembrasActivas: 0,
    totalCultivos: 0,
    alertasPendientes: 0,
    inversionTotal: 0,
    ingresosEstimados: 0
  });
  const [siembrasActivas, setSiembrasActivas] = useState([]);
  const [allCultivos, setAllCultivos] = useState([]);
  const [allAsignaciones, setAllAsignaciones] = useState([]);
  const [variablesAmbientales, setVariablesAmbientales] = useState([]);
  const [alertasRecientes, setAlertasRecientes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [
        userData,
        siembrasData,
        cultivosData,
        cosechasData,
        alertasData,
        variablesData,
        asignacionesData
      ] = await Promise.all([
        UserEntity.me().catch(() => null),
        Siembra.list("-created_date", 10),
        Cultivo.list(),
        Cosecha.list("-created_date", 5),
        Alerta.list("-created_date", 5),
        VariableAmbiental.list("-fecha_hora", 20),
        AsignaSiembra.list()
      ]);

      setUser(userData);
      setSiembrasActivas(siembrasData);
      setAllCultivos(cultivosData);
      setAllAsignaciones(asignacionesData);
      setVariablesAmbientales(variablesData);
      setAlertasRecientes(alertasData);

      // Calculate stats
      const siembrasActivasCount = siembrasData.filter(s => 
        !s.id_estado_siembra || s.id_estado_siembra !== 'completed'
      ).length;

      const inversionTotal = siembrasData.reduce((sum, s) => sum + (s.inversion || 0), 0);
      const ingresosTotal = cosechasData.reduce((sum, c) => sum + (c.ingresos || 0), 0);

      setStats({
        totalSiembras: siembrasData.length,
        siembrasActivas: siembrasActivasCount,
        totalCultivos: cultivosData.length,
        alertasPendientes: alertasData.length,
        inversionTotal,
        ingresosEstimados: ingresosTotal
      });

    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setIsLoading(false);
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard Agrícola
          </h1>
          <p className="text-gray-600">
            {user ? `Bienvenido, ${user.full_name}` : 'Gestiona tus cultivos de manera inteligente'}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</span>
        </div>
      </div>

      {/* Stats Overview */}
      <StatsOverview stats={stats} isLoading={isLoading} />

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Active Siembras */}
        <div className="lg:col-span-2">
          <ActiveSiembras 
            siembras={siembrasActivas}
            cultivos={allCultivos}
            asignaciones={allAsignaciones}
            isLoading={isLoading}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <EnvironmentMonitor 
            variables={variablesAmbientales}
            isLoading={isLoading}
          />
          
          <RecentAlerts 
            alertas={alertasRecientes}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}

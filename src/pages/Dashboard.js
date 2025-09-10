import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Thermometer,
  Droplets,
  Sun,
  User,
  Sprout,
  DollarSign,
  Bell,
  Check,
  Ellipsis,
  Circle,
  TrendingUp,
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import {
  Cultivo,
  Siembra,
  Alerta,
  User as UserEntity,
} from "../entities/all";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    siembrasActivas: 0,
    totalCultivos: 0,
    inversionTotal: 0,
    alertasPendientes: 0,
    totalSiembras: 0,
    ingresosEstimados: 0,
  });
  const [activeSiembras, setActiveSiembras] = useState([]);
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [ambientMonitor, setAmbientMonitor] = useState({
    temperatura: 22,
    humedad: 65,
    luminosidad: 850,
    ph: 6.5,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [
        userData,
        siembrasData,
        cultivosData,
        alertasData,
      ] = await Promise.all([
        UserEntity.me().catch(() => null),
        Siembra.list(),
        Cultivo.list(),
        Alerta.list(),
      ]);

      setUser(userData);

      const siembrasActivas = siembrasData.filter(
        (s) => s.id_estado_siembra === "en_desarrollo"
      );
      const alertasPendientes = alertasData.filter(
        (a) => a.id_estado_alerta === "nueva"
      );

      setStats({
        siembrasActivas: siembrasActivas.length,
        totalCultivos: cultivosData.length,
        inversionTotal: siembrasData.reduce(
          (sum, s) => sum + (s.costo_estimado || 0),
          0
        ),
        alertasPendientes: alertasPendientes.length,
        totalSiembras: siembrasData.length,
        ingresosEstimados: siembrasData.reduce(
          (sum, s) => sum + (s.ingreso_estimado || 0),
          0
        ),
      });

      const activeSiembrasWithCultivo = await Promise.all(
        siembrasActivas.map(async (siembra) => {
          const asignacion = await Siembra.get(siembra.id);
          const cultivo = asignacion
            ? await Cultivo.get(asignacion.id_cultivo)
            : null;
          return {
            ...siembra,
            cultivo,
          };
        })
      );
      setActiveSiembras(activeSiembrasWithCultivo);
      setRecentAlerts(alertasPendientes.slice(0, 3));

      // Mock data for ambient monitor, replace with real data
      setAmbientMonitor({
        temperatura: 22,
        humedad: 65,
        luminosidad: 850,
        ph: 6.5,
      });
    } catch (error) {
      console.error("Error al cargar datos del dashboard:", error);
    }
  };

  const getMetricIcon = (metric) => {
    switch (metric) {
      case "siembrasActivas":
        return <Sprout className="w-5 h-5 text-white" />;
      case "totalCultivos":
        return <Sprout className="w-5 h-5 text-white" />;
      case "inversionTotal":
        return <DollarSign className="w-5 h-5 text-white" />;
      case "alertasPendientes":
        return <Bell className="w-5 h-5 text-white" />;
      case "totalSiembras":
        return <Sprout className="w-5 h-5 text-white" />;
      case "ingresosEstimados":
        return <TrendingUp className="w-5 h-5 text-white" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "En desarrollo":
        return (
          <Badge className="bg-green-100 text-green-800">
            En desarrollo
          </Badge>
        );
      case "Cosechada":
        return (
          <Badge className="bg-blue-100 text-blue-800">
            Cosechada
          </Badge>
        );
      case "Nueva":
        return (
          <Badge className="bg-red-100 text-red-800">
            Nueva
          </Badge>
        );
      default:
        return null;
    }
  };

  const MetricCard = ({ title, value, color, icon, description }) => (
    <Card className="bg-white rounded-lg shadow-sm overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={`p-2 rounded-full ${color}`}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-gray-500">{description}</p>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-8 space-y-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard Agrícola
          </h1>
          {user && (
            <p className="text-sm text-gray-500 mt-1">
              Bienvenido, {user.full_name}
            </p>
          )}
        </div>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString("es-MX", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <MetricCard
          title="Siembras Activas"
          value={stats.siembrasActivas}
          description="En desarrollo"
          color="bg-green-500"
          icon={<Sprout className="w-5 h-5 text-white" />}
        />
        <MetricCard
          title="Total Cultivos"
          value={stats.totalCultivos}
          description="Variedades registradas"
          color="bg-green-500"
          icon={<Sprout className="w-5 h-5 text-white" />}
        />
        <MetricCard
          title="Inversión Total"
          value={`$${stats.inversionTotal}`}
          description="Capital invertido"
          color="bg-blue-500"
          icon={<DollarSign className="w-5 h-5 text-white" />}
        />
        <MetricCard
          title="Alertas Pendientes"
          value={stats.alertasPendientes}
          description="Todo en orden"
          color="bg-red-500"
          icon={<Bell className="w-5 h-5 text-white" />}
        />
        <MetricCard
          title="Total Siembras"
          value={stats.totalSiembras}
          description="Historial completo"
          color="bg-green-500"
          icon={<Sprout className="w-5 h-5 text-white" />}
        />
        <MetricCard
          title="Ingresos Estimados"
          value={`$${stats.ingresosEstimados}`}
          description="Proyección actual"
          color="bg-yellow-500"
          icon={<TrendingUp className="w-5 h-5 text-white" />}
        />
      </div>

      {/* Active Siembras & Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-white rounded-lg shadow-sm p-6">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-200">
            <CardTitle className="text-xl font-bold">
              Siembras Activas ({activeSiembras.length})
            </CardTitle>
            <Link to="/siembras">
              <Button variant="outline" className="text-sm">
                Ver todas
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="mt-4 space-y-4">
            {activeSiembras.map((siembra) => (
              <div
                key={siembra.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-md"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={siembra.cultivo?.imagen || "https://placehold.co/60x60/d1d5db/FFFFFF?text=?"}
                    alt={siembra.cultivo?.nombre_comun || "Cultivo"}
                    className="w-12 h-12 object-cover rounded-md"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {siembra.cultivo?.nombre_comun || "Cultivo no asignado"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {siembra.cultivo?.nombre_cientifico || "N/A"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Costo: ${siembra.costo_estimado || "0"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">
                    En desarrollo
                  </Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Abrir menú</span>
                        <Ellipsis className="h-4 w-4 text-gray-500" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Link to={`/siembras/${siembra.id}`}>Detalles</Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Environmental Monitor */}
        <div className="space-y-6">
          <Card className="bg-white rounded-lg shadow-sm p-6">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-200">
              <CardTitle className="text-xl font-bold">
                Monitoreo Ambiental
              </CardTitle>
              <Link to="/monitoreo">
                <Button variant="outline" className="text-sm">
                  Ver detalles
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="mt-4 grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-red-50">
                <Thermometer className="w-6 h-6 text-red-500" />
                <p className="text-2xl font-bold text-red-700 mt-2">
                  {ambientMonitor.temperatura}°C
                </p>
                <p className="text-sm text-red-500">Temperatura</p>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-blue-50">
                <Droplets className="w-6 h-6 text-blue-500" />
                <p className="text-2xl font-bold text-blue-700 mt-2">
                  {ambientMonitor.humedad}%
                </p>
                <p className="text-sm text-blue-500">Humedad</p>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-yellow-50">
                <Sun className="w-6 h-6 text-yellow-500" />
                <p className="text-2xl font-bold text-yellow-700 mt-2">
                  {ambientMonitor.luminosidad} lux
                </p>
                <p className="text-sm text-yellow-500">Luminosidad</p>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-purple-50">
                <Circle className="w-6 h-6 text-purple-500" />
                <p className="text-2xl font-bold text-purple-700 mt-2">
                  {ambientMonitor.ph}
                </p>
                <p className="text-sm text-purple-500">pH del Suelo</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-lg shadow-sm p-6">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-200">
              <CardTitle className="text-xl font-bold">
                Alertas Recientes
              </CardTitle>
              <Link to="/alertas">
                <Button variant="outline" className="text-sm">
                  Ver todas
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="mt-4 space-y-4">
              {recentAlerts.length > 0 ? (
                recentAlerts.map((alerta) => (
                  <div
                    key={alerta.id}
                    className="flex items-center justify-between p-4 bg-red-50 rounded-md"
                  >
                    <div className="flex items-center gap-4">
                      <Bell className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="font-medium text-red-800">
                          {alerta.mensaje}
                        </p>
                        <p className="text-xs text-red-600">
                          {alerta.fecha_hora}
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-red-100 text-red-800">Nueva</Badge>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">
                  No hay alertas recientes.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

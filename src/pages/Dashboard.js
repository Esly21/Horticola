import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Siembra,
  Cultivo,
  Alerta,
  VariableAmbiental,
  User,
} from "../entities/all";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Thermometer,
  Cloud,
  Droplets,
  Sun,
  Activity,
  ArrowRight,
  Sprout,
  Leaf,
  BellRing,
  CircleCheck,
  CircleAlert,
} from "lucide-react";
import { Skeleton } from "../components/ui/skeleton";
import { format } from "date-fns";

const MetricCard = ({ icon: Icon, title, value, unit, isLoading, color }) => (
  <Card className="shadow-sm">
    <CardContent className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {isLoading ? (
          <Skeleton className="w-10 h-10 rounded-full" />
        ) : (
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100">
            <Icon className={`w-6 h-6 ${color}`} />
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          {isLoading ? (
            <Skeleton className="h-6 w-16 mt-1" />
          ) : (
            <p className="text-xl font-bold text-gray-900">
              {value}
              {unit}
            </p>
          )}
        </div>
      </div>
    </CardContent>
  </Card>
);

const SiembraCard = ({ siembra, cultivo, isLoading }) => {
  if (isLoading) {
    return (
      <Card className="shadow-sm">
        <CardContent className="p-4 space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-1/4" />
          <div className="flex items-center justify-between mt-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-1/4" />
          </div>
        </CardContent>
      </Card>
    );
  }

  const daysUntilHarvest = cultivo?.tiempo_cosecha
    ? Math.max(
        0,
        Math.floor(
          (new Date(siembra.fecha_inicio).getTime() +
            cultivo.tiempo_cosecha * 24 * 60 * 60 * 1000 -
            new Date().getTime()) /
            (24 * 60 * 60 * 1000)
        )
      )
    : null;

  return (
    <Card className="shadow-sm transition-all duration-200 hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Sprout className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-bold text-gray-900">
              Siembra #{siembra.id.slice(-8)}
            </h3>
          </div>
          <Badge className="bg-green-100 text-green-700">En Desarrollo</Badge>
        </div>
        <p className="text-sm text-gray-500">
          Cultivo: {cultivo?.nombre_comun || "N/A"}
        </p>
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <p>
            Cosecha en:{" "}
            <span className="font-semibold text-gray-900">
              {daysUntilHarvest !== null ? `${daysUntilHarvest} días` : "N/A"}
            </span>
          </p>
          <Link to={`/siembras/${siembra.id}`}>
            <Button variant="ghost" size="sm">
              Detalles
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

const MetricOverview = ({
  siembras,
  cultivos,
  variables,
  alertas,
  isLoading,
}) => {
  const totalSiembras = siembras.length;
  const siembrasActivas = siembras.filter(
    (s) => s.id_estado_siembra === "estado_activo"
  ).length;
  const totalCultivos = cultivos.length;
  const alertasPendientes = alertas.filter(
    (a) => a.id_estado === "estado_pendiente"
  ).length;

  const totalInversion = siembras.reduce((sum, s) => sum + (s.inversion || 0), 0);
  const ingresosEstimados = siembras.reduce(
    (sum, s) => sum + (s.ingresos_estimados || 0),
    0
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
      <MetricCard
        icon={Sprout}
        title="Siembras Activas"
        value={siembrasActivas}
        isLoading={isLoading}
        color="text-green-600"
      />
      <MetricCard
        icon={Leaf}
        title="Total Cultivos"
        value={totalCultivos}
        isLoading={isLoading}
        color="text-green-600"
      />
      <MetricCard
        icon={Cloud}
        title="Inversión Total"
        value={`$${totalInversion.toFixed(2)}`}
        isLoading={isLoading}
        color="text-green-600"
      />
      <MetricCard
        icon={BellRing}
        title="Alertas Pendientes"
        value={alertasPendientes}
        isLoading={isLoading}
        color="text-red-500"
      />
      <MetricCard
        icon={CircleCheck}
        title="Total Siembras"
        value={totalSiembras}
        isLoading={isLoading}
        color="text-green-600"
      />
      <MetricCard
        icon={CircleAlert}
        title="Ingresos Estimados"
        value={`$${ingresosEstimados.toFixed(2)}`}
        isLoading={isLoading}
        color="text-yellow-500"
      />
    </div>
  );
};

const EnvironmentMonitor = ({ variables, isLoading }) => {
  const getLatestValue = (tipoVariable, defaultValue) => {
    const latest = variables
      .filter((v) => v.id_tipo_variable === tipoVariable)
      .sort((a, b) => new Date(b.fecha_hora) - new Date(a.fecha_hora))[0];
    return latest ? latest.valor : defaultValue;
  };

  const latestTemp = getLatestValue("temperatura_id", "22.5");
  const latestHum = getLatestValue("humedad_id", "60");
  const latestLuz = getLatestValue("luminosidad_id", "850");
  const latestPh = getLatestValue("ph_id", "6.5");

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Thermometer className="w-5 h-5 text-green-600" />
          Monitoreo Ambiental
        </CardTitle>
        <CardDescription>
          Condiciones óptimas para el crecimiento
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-red-500 mb-2">
            <Thermometer className="w-5 h-5" />
            <span className="text-sm font-medium">Temperatura</span>
          </div>
          {isLoading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <p className="text-2xl font-bold text-gray-900">
              {latestTemp}°C
            </p>
          )}
        </div>
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-blue-500 mb-2">
            <Droplets className="w-5 h-5" />
            <span className="text-sm font-medium">Humedad</span>
          </div>
          {isLoading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <p className="text-2xl font-bold text-gray-900">
              {latestHum}%
            </p>
          )}
        </div>
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-yellow-500 mb-2">
            <Sun className="w-5 h-5" />
            <span className="text-sm font-medium">Luminosidad</span>
          </div>
          {isLoading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <p className="text-2xl font-bold text-gray-900">
              {latestLuz} lux
            </p>
          )}
        </div>
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-purple-500 mb-2">
            <Activity className="w-5 h-5" />
            <span className="text-sm font-medium">pH del Suelo</span>
          </div>
          {isLoading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <p className="text-2xl font-bold text-gray-900">
              {latestPh}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const RecentAlerts = ({ alertas, isLoading }) => (
  <Card className="shadow-sm">
    <CardHeader>
      <div className="flex items-center justify-between">
        <CardTitle className="text-lg font-bold text-gray-900">
          Alertas Recientes
        </CardTitle>
        <Link to="/alertas">
          <Button variant="ghost" size="sm">
            Ver todas
          </Button>
        </Link>
      </div>
    </CardHeader>
    <CardContent className="space-y-4">
      {isLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      ) : alertas.length > 0 ? (
        alertas.map((alerta) => (
          <div
            key={alerta.id}
            className={`p-3 rounded-xl border ${
              alerta.severidad === "critical"
                ? "border-red-200 bg-red-50"
                : alerta.severidad === "warning"
                ? "border-yellow-200 bg-yellow-50"
                : "border-gray-200 bg-gray-50"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-800">
                {alerta.titulo}
              </p>
              <Badge
                className={`${
                  alerta.severidad === "critical"
                    ? "bg-red-600 text-white"
                    : alerta.severidad === "warning"
                    ? "bg-yellow-600 text-white"
                    : "bg-gray-400 text-white"
                }`}
              >
                {alerta.severidad.charAt(0).toUpperCase() +
                  alerta.severidad.slice(1)}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-gray-600">{alerta.mensaje}</p>
            <p className="mt-1 text-xs text-gray-400">
              {format(new Date(alerta.fecha), "dd/MM/yyyy HH:mm")}
            </p>
          </div>
        ))
      ) : (
        <p className="text-sm text-center text-gray-500">
          No hay alertas recientes
        </p>
      )}
    </CardContent>
  </Card>
);

export default function Dashboard() {
  const [siembras, setSiembras] = useState([]);
  const [cultivos, setCultivos] = useState([]);
  const [alertas, setAlertas] = useState([]);
  const [variables, setVariables] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const userEntity = await User.me();
      if (userEntity) {
        setUser(userEntity);
        const [
          siembrasData,
          cultivosData,
          alertasData,
          variablesData,
        ] = await Promise.all([
          Siembra.list("-created_date"),
          Cultivo.list(),
          Alerta.list("-fecha"),
          VariableAmbiental.list("-fecha_hora", 200),
        ]);
        setSiembras(siembrasData);
        setCultivos(cultivosData);
        setAlertas(alertasData.slice(0, 5));
        setVariables(variablesData);
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setIsLoading(false);
  };

  const greeting = `Bienvenido, ${user?.name || "Jared Chala Carbajal"}`;

  return (
    <div className="p-8 space-y-8 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{greeting}</h1>
          <p className="text-lg text-gray-500">
            Resumen del estado de tus proyectos.
          </p>
        </div>
        <p className="text-lg text-gray-600">
          {format(new Date(), "EEEE, dd 'de' MMMM 'de' yyyy")}
        </p>
      </div>

      <MetricOverview
        siembras={siembras}
        cultivos={cultivos}
        variables={variables}
        alertas={alertas}
        isLoading={isLoading}
      />

      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
        <div className="lg:col-span-1 xl:col-span-2 space-y-6">
          <Card className="p-6">
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-xl font-bold text-gray-900">
                Siembras Activas ({siembras.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 grid gap-4 md:grid-cols-2">
              {isLoading ? (
                Array.from({ length: 2 }).map((_, index) => (
                  <SiembraCard key={index} isLoading={true} />
                ))
              ) : siembras.length > 0 ? (
                siembras.map((siembra) => (
                  <SiembraCard
                    key={siembra.id}
                    siembra={siembra}
                    cultivo={cultivos.find(
                      (c) => c.id === siembra.id_cultivo
                    )}
                  />
                ))
              ) : (
                <p className="text-gray-500 text-center col-span-full">
                  No hay siembras activas.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 xl:col-span-1 space-y-8">
          <EnvironmentMonitor variables={variables} isLoading={isLoading} />
          <RecentAlerts alertas={alertas} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useCallback } from "react";
import { 
  VariableAmbiental, 
  Sensor, 
  TipoVariable, 
  //Unidad,
  Siembra
} from "../entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { 
  Thermometer, 
  Droplets, 
  Sun, 
  Wind,
  Activity,
  TrendingUp,
  //TrendingDown
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { format } from "date-fns";
import { Skeleton } from "../components/ui/skeleton";

// Helper para obtener el último valor de un tipo de variable
const getLatestValue = (variables, tipoId, defaultValue) => {
  const relevantVars = variables
    .filter(v => v.id_tipo_variable === tipoId)
    .sort((a, b) => new Date(b.fecha_hora) - new Date(a.fecha_hora));
  return relevantVars.length > 0 ? relevantVars[0].valor : defaultValue;
};

// Helper para procesar datos para el gráfico
const processChartData = (variables) => {
  const dataByTime = {};

  variables.forEach(v => {
    const time = format(new Date(v.fecha_hora), 'HH:mm');
    if (!dataByTime[time]) {
      dataByTime[time] = { time };
    }
    
    // Asumimos IDs fijos para los tipos de variable para el gráfico
    if (v.id_tipo_variable === 'temperatura_id') {
      dataByTime[time].temperatura = v.valor;
    } else if (v.id_tipo_variable === 'humedad_id') {
      dataByTime[time].humedad = v.valor;
    } else if (v.id_tipo_variable === 'ph_id') {
      dataByTime[time].ph = v.valor;
    }
  });

  return Object.values(dataByTime).sort((a, b) => a.time.localeCompare(b.time));
};

export default function Monitoreo() {
  const [variables, setVariables] = useState([]);
  const [sensores, setSensores] = useState([]);
  const [siembras, setSiembras] = useState([]);
  const [tiposVariable, setTiposVariable] = useState([]);
  const [selectedSiembra, setSelectedSiembra] = useState("all");
  const [timeRange, setTimeRange] = useState("24h");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [selectedSiembra, timeRange]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      // Aquí necesitarás los IDs reales de tus Tipos de Variable
      // Por ahora, usaremos IDs de ejemplo que debes reemplazar
      const tipoTempId = 'temperatura_id'; 
      const tipoHumedadId = 'humedad_id';
      const tipoPhId = 'ph_id';
      const tipoLuzId = 'luminosidad_id';

      const [variablesData, sensoresData, siembrasData, tiposVarData] = await Promise.all([
        VariableAmbiental.list("-fecha_hora", 200),
        Sensor.list(),
        Siembra.list(),
        TipoVariable.list()
      ]);
      
      setVariables(variablesData);
      setSensores(sensoresData);
      setSiembras(siembrasData);
      setTiposVariable(tiposVarData);
    } catch (error) {
      console.error("Error loading monitoring data:", error);
    }
    setIsLoading(false);
  };

  const getStatusForSensor = (sensorId) => {
    const lastReading = variables
      .filter(v => v.id_sensor === sensorId)
      .sort((a, b) => new Date(b.fecha_hora) - new Date(a.fecha_hora))[0];

    if (!lastReading) return { status: "offline", battery: 0 };
    
    const minutesAgo = (new Date() - new Date(lastReading.fecha_hora)) / (1000 * 60);
    return {
      status: minutesAgo < 15 ? 'online' : 'offline',
      battery: 100 - Math.floor(Math.random() * 20) // Mock battery
    };
  };

  const latestValues = {
    // Reemplaza los IDs con los que correspondan en tu base de datos
    temperatura: getLatestValue(variables, 'temperatura_id', 25),
    humedad: getLatestValue(variables, 'humedad_id', 60),
    luminosidad: getLatestValue(variables, 'luminosidad_id', 800),
    ph: getLatestValue(variables, 'ph_id', 6.5)
  };
  
  const chartData = processChartData(variables);

  const MetricCard = ({ icon: Icon, title, value, unit, color, status }) => (
    <Card className="relative overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Icon className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
          {isLoading ? <Skeleton className="w-5 h-5" /> : <TrendingUp className="w-5 h-5 text-green-500" />}
        </div>
        {isLoading ? <Skeleton className="h-8 w-20 mb-2" /> : 
        <div className="text-3xl font-bold text-gray-900 mb-2">
          {typeof value === 'number' ? value.toFixed(1) : value}{unit}
        </div>}
        <div className="text-sm text-gray-600 mb-1">
          {title}
        </div>
        {isLoading ? <Skeleton className="h-5 w-16" /> :
        <div className={`text-xs px-2 py-1 rounded-full inline-block ${
          status === 'optimal' ? 'bg-green-100 text-green-800' :
          status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {status === 'optimal' ? 'Óptimo' : status === 'warning' ? 'Advertencia' : 'Crítico'}
        </div>}
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header and Filters */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Monitoreo Ambiental
          </h1>
          <p className="text-gray-600">
            Supervisa las condiciones de tus cultivos en tiempo real desde tus sensores
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedSiembra}
            onChange={(e) => setSelectedSiembra(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">Todas las siembras</option>
            {siembras.map(siembra => (
              <option key={siembra.id} value={siembra.id}>
                Siembra #{siembra.id?.slice(-8)}
              </option>
            ))}
          </select>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="24h">Últimas 24 horas</option>
            <option value="7d">Últimos 7 días</option>
          </select>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard icon={Thermometer} title="Temperatura" value={latestValues.temperatura} unit="°C" color="bg-red-500" status="optimal" />
        <MetricCard icon={Droplets} title="Humedad" value={latestValues.humedad} unit="%" color="bg-blue-500" status="optimal" />
        <MetricCard icon={Sun} title="Luminosidad" value={latestValues.luminosidad} unit=" lux" color="bg-yellow-500" status="warning" />
        <MetricCard icon={Wind} title="pH del Suelo" value={latestValues.ph} unit="" color="bg-purple-500" status="optimal" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Tendencias de Variables Ambientales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                {isLoading ? <Skeleton className="h-full w-full" /> :
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="time" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="temperatura" stroke="#ef4444" name="Temperatura (°C)" />
                    <Line type="monotone" dataKey="humedad" stroke="#3b82f6" name="Humedad (%)" />
                    <Line type="monotone" dataKey="ph" stroke="#8b5cf6" name="pH" />
                  </LineChart>
                </ResponsiveContainer>}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-green-600" />
                Estado de Sensores
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-32 w-full" /> :
              <div className="space-y-3">
                {sensores.map((sensor) => {
                  const { status, battery } = getStatusForSensor(sensor.id);
                  return (
                  <div key={sensor.id} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm">{sensor.nombre}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        status === 'online' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {status === 'online' ? 'En línea' : 'Desconectado'}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Batería: {battery}%
                    </div>
                  </div>
                )})}
              </div>}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
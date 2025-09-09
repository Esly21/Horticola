import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { 
  Thermometer, 
  Droplets, 
  Sun, 
  Wind,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { Skeleton } from "./components/ui/skeleton";

const VariableCard = ({ icon: Icon, title, value, unit, color, trend }) => (
  <div className={`p-4 rounded-lg ${color} bg-opacity-10 border border-opacity-20`}>
    <div className="flex items-center justify-between mb-2">
      <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
      {trend && (
        trend > 0 ? 
          <TrendingUp className="w-4 h-4 text-green-500" /> :
          <TrendingDown className="w-4 h-4 text-red-500" />
      )}
    </div>
    <div className="text-2xl font-bold text-gray-900 mb-1">
      {value}{unit}
    </div>
    <div className="text-sm text-gray-600">
      {title}
    </div>
  </div>
);

export default function EnvironmentMonitor({ variables, isLoading }) {
  const getLatestByType = (type) => {
    const typeVariables = variables.filter(v => 
      v.id_tipo_variable === type || 
      (type === 'temperatura' && v.temperatura_actual) ||
      (type === 'humedad' && v.humedad_actual)
    );
    return typeVariables[0];
  };

  const mockVariables = [
    {
      id: 'temp',
      icon: Thermometer,
      title: 'Temperatura',
      value: variables.length > 0 ? 
        (variables.find(v => v.temperatura_actual)?.temperatura_actual || 22) : 22,
      unit: '°C',
      color: 'bg-red-500',
      trend: 1
    },
    {
      id: 'humidity', 
      icon: Droplets,
      title: 'Humedad',
      value: variables.length > 0 ? 
        (variables.find(v => v.humedad_actual)?.humedad_actual || 65) : 65,
      unit: '%',
      color: 'bg-blue-500',
      trend: -1
    },
    {
      id: 'light',
      icon: Sun,
      title: 'Luminosidad',
      value: variables.length > 0 ? 
        (variables.find(v => v.valor && v.id_tipo_variable === 'light')?.valor || 850) : 850,
      unit: ' lux',
      color: 'bg-yellow-500',
      trend: 1
    },
    {
      id: 'ph',
      icon: Wind,
      title: 'pH del Suelo',
      value: variables.length > 0 ? 
        (variables.find(v => v.valor && v.id_tipo_variable === 'ph')?.valor || 6.5) : 6.5,
      unit: '',
      color: 'bg-purple-500',
      trend: 0
    }
  ];

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Monitoreo Ambiental</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="p-4 border rounded-lg">
                <Skeleton className="w-5 h-5 mb-2" />
                <Skeleton className="h-8 w-16 mb-1" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Thermometer className="w-5 h-5 text-blue-600" />
          Monitoreo Ambiental
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {mockVariables.map((variable) => (
            <VariableCard
              key={variable.id}
              {...variable}
            />
          ))}
        </div>
        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-green-700">
              Condiciones óptimas para el crecimiento
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
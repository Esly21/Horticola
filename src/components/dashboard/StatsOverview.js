import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { 
  Sprout, 
  TrendingUp, 
  AlertTriangle, 
  DollarSign,
  Leaf, // Changed from Seedling to Leaf
  BarChart3
} from "lucide-react";
import { Skeleton } from "./components/ui/skeleton";

const StatCard = ({ title, value, icon: Icon, color, trend, isLoading }) => (
  <Card className="relative overflow-hidden hover:shadow-lg transition-all duration-300">
    <div className={`absolute top-0 right-0 w-32 h-32 ${color} opacity-10 rounded-full transform translate-x-8 -translate-y-8`} />
    <CardHeader className="pb-2">
      <div className="flex items-center justify-between">
        <CardTitle className="text-sm font-medium text-gray-600">
          {title}
        </CardTitle>
        <div className={`p-2 rounded-lg ${color} bg-opacity-20`}>
          <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
        </div>
      </div>
    </CardHeader>
    <CardContent>
      {isLoading ? (
        <Skeleton className="h-8 w-20" />
      ) : (
        <div className="text-2xl font-bold text-gray-900 mb-1">
          {typeof value === 'number' && value % 1 !== 0 ? value.toFixed(2) : value}
        </div>
      )}
      {trend && (
        <div className="flex items-center text-xs text-green-600">
          <TrendingUp className="w-3 h-3 mr-1" />
          {trend}
        </div>
      )}
    </CardContent>
  </Card>
);

export default function StatsOverview({ stats, isLoading }) {
  const statCards = [
    {
      title: "Siembras Activas",
      value: stats.siembrasActivas,
      icon: Leaf, // Changed from Seedling to Leaf
      color: "bg-green-500",
      trend: "En desarrollo"
    },
    {
      title: "Total Cultivos",
      value: stats.totalCultivos,
      icon: Sprout,
      color: "bg-emerald-500",
      trend: "Variedades registradas"
    },
    {
      title: "Inversión Total",
      value: `$${stats.inversionTotal.toLocaleString()}`,
      icon: DollarSign,
      color: "bg-blue-500",
      trend: "Capital invertido"
    },
    {
      title: "Alertas Pendientes", 
      value: stats.alertasPendientes,
      icon: AlertTriangle,
      color: stats.alertasPendientes > 0 ? "bg-red-500" : "bg-gray-400",
      trend: stats.alertasPendientes > 0 ? "Requieren atención" : "Todo en orden"
    },
    {
      title: "Total Siembras",
      value: stats.totalSiembras,
      icon: BarChart3,
      color: "bg-purple-500",
      trend: "Historial completo"
    },
    {
      title: "Ingresos Estimados",
      value: `$${stats.ingresosEstimados.toLocaleString()}`,
      icon: TrendingUp,
      color: "bg-yellow-500",
      trend: "Proyección actual"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {statCards.map((stat, index) => (
        <StatCard
          key={index}
          {...stat}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}

//import React from "react";
import { Card, CardContent } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye
} from "lucide-react";
import { format } from "date-fns";

export default function AlertaCard({ alerta, estado, onShowDetails }) {
  const isResolved = estado?.tipo === 'Resuelta';

  const getSeverityConfig = () => {
    if (isResolved) {
      return {
        icon: CheckCircle,
        color: 'text-gray-400',
        bgColor: 'bg-gray-50 border-gray-200',
        badgeColor: 'bg-gray-100 text-gray-600',
        badgeText: 'Resuelta'
      };
    }
    switch (alerta.severidad) {
      case 'critical':
        return {
          icon: AlertTriangle,
          color: 'text-red-500',
          bgColor: 'bg-red-50 border-red-200',
          badgeColor: 'bg-red-100 text-red-800',
          badgeText: 'Crítica'
        };
      case 'warning':
        return {
          icon: Clock,
          color: 'text-yellow-500',
          bgColor: 'bg-yellow-50 border-yellow-200',
          badgeColor: 'bg-yellow-100 text-yellow-800',
          badgeText: 'Advertencia'
        };
      default:
        return {
          icon: CheckCircle,
          color: 'text-blue-500',
          bgColor: 'bg-blue-50 border-blue-200',
          badgeColor: 'bg-blue-100 text-blue-800',
          badgeText: 'Informativa'
        };
    }
  };

  const config = getSeverityConfig();
  const Icon = config.icon;

  return (
    <Card className={`${config.bgColor} border-l-4 ${isResolved ? 'opacity-70' : ''} hover:shadow-md transition-all duration-200`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Icon className={`w-6 h-6 ${config.color} mt-1 flex-shrink-0`} />
          <div className="flex-1">
            <h3 className={`font-semibold mb-1 ${isResolved ? 'line-through text-gray-600' : 'text-gray-900'}`}>
              {alerta.titulo}
            </h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {alerta.mensaje}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>
                  {alerta.fecha ? format(new Date(alerta.fecha), 'dd/MM/yyyy HH:mm') : 'Sin fecha'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={config.badgeColor}>
                  {config.badgeText}
                </Badge>
                <Button variant="outline" size="sm" onClick={() => onShowDetails(alerta)}>
                  <Eye className="w-4 h-4 mr-1" />
                  Detalles
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { 
  AlertTriangle, 
  Clock,
  ExternalLink
} from "lucide-react";
import { Skeleton } from "./components/ui/skeleton";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const AlertCard = ({ alert }) => {
  const getSeverityColor = () => {
    // Mock severity based on message content
    const message = alert.mensaje?.toLowerCase() || '';
    if (message.includes('crítico') || message.includes('peligro')) {
      return 'bg-red-100 text-red-800';
    } else if (message.includes('advertencia') || message.includes('atención')) {
      return 'bg-yellow-100 text-yellow-800';
    } else {
      return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-sm font-medium text-gray-900 line-clamp-2">
              {alert.mensaje || 'Nueva alerta del sistema'}
            </p>
            <Badge className={getSeverityColor()}>
              Nuevo
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span>
              {alert.fecha ? 
                format(new Date(alert.fecha), 'dd/MM HH:mm') :
                format(new Date(), 'dd/MM HH:mm')
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function RecentAlerts({ alertas, isLoading }) {
  // Mock alerts if none exist
  const mockAlerts = alertas.length === 0 ? [
    {
      id: '1',
      mensaje: 'Temperatura alta detectada en Sector A - Parcela 1',
      fecha: new Date().toISOString()
    },
    {
      id: '2', 
      mensaje: 'Humedad del suelo baja en cultivo de tomates',
      fecha: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: '3',
      mensaje: 'Revisión programada de sensores pendiente',
      fecha: new Date(Date.now() - 7200000).toISOString()
    }
  ] : alertas.slice(0, 5);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Alertas Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="p-3 border rounded-lg">
                <div className="flex items-start gap-3">
                  <Skeleton className="w-5 h-5 rounded" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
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
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Alertas Recientes
          </CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link to={createPageUrl("Alertas")}>
              <ExternalLink className="w-3 h-3 mr-1" />
              Ver todas
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {mockAlerts.length === 0 ? (
          <div className="text-center py-6">
            <AlertTriangle className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">Sin alertas recientes</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {mockAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
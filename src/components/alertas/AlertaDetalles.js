import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./components/ui/dialog";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { format } from "date-fns";

export default function AlertaDetalles({ alerta, estado, show, onClose, onUpdateStatus }) {
  if (!show || !alerta) return null;

  const isResolved = estado?.tipo === 'Resuelta';

  const severityConfig = {
    critical: { text: "Crítica", color: "bg-red-100 text-red-800", icon: AlertTriangle },
    warning: { text: "Advertencia", color: "bg-yellow-100 text-yellow-800", icon: Clock },
    info: { text: "Informativa", color: "bg-blue-100 text-blue-800", icon: CheckCircle },
  }[alerta.severidad] || {};

  const SeverityIcon = severityConfig.icon || AlertTriangle;

  return (
    <Dialog open={show} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <SeverityIcon className={`w-6 h-6 ${severityConfig.color?.replace('bg-', 'text-')}`} />
            Detalles de la Alerta
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <h2 className="text-lg font-bold text-gray-900">{alerta.titulo}</h2>
          <p className="text-gray-600">{alerta.mensaje}</p>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-gray-500">Fecha</p>
              <p>{alerta.fecha ? format(new Date(alerta.fecha), 'dd/MM/yyyy HH:mm:ss') : 'N/A'}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-500">Severidad</p>
              <Badge className={severityConfig.color}>{severityConfig.text}</Badge>
            </div>
            <div>
              <p className="font-semibold text-gray-500">Siembra ID</p>
              <p>{alerta.id_siembra ? `#${alerta.id_siembra.slice(-8)}` : 'No asignada'}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-500">Estado</p>
              <Badge className={isResolved ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                {estado?.tipo || 'Indefinido'}
              </Badge>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cerrar</Button>
          {!isResolved && (
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={() => onUpdateStatus(alerta.id, 'Resuelta')}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Marcar como Resuelta
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
import React from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { 
  Leaf,
  Calendar,
  DollarSign,
  Edit,
  Trash2
} from "lucide-react";
import { Skeleton } from "./components/ui/skeleton";
import { format } from "date-fns";

const SiembraCard = ({ siembra, onEdit, onDelete }) => {
  return (
    <Card className="hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">
              Siembra #{siembra.id?.slice(-8) || 'N/A'}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>
                {siembra.fecha_inicio 
                  ? format(new Date(siembra.fecha_inicio), 'dd/MM/yyyy')
                  : 'Sin fecha'
                }
              </span>
            </div>
          </div>
          <Badge className="bg-green-100 text-green-800">Activa</Badge>
        </div>

        {siembra.notas && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {siembra.notas}
          </p>
        )}

        {siembra.inversion > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <DollarSign className="w-4 h-4" />
            <span>Inversión: ${siembra.inversion.toLocaleString()}</span>
          </div>
        )}

        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(siembra)}
          >
            <Edit className="w-4 h-4 mr-1" />
            Editar
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(siembra.id)}
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Eliminar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const SiembraSkeleton = () => (
  <Card>
    <CardContent className="p-6">
      <Skeleton className="h-5 w-1/3 mb-2" />
      <Skeleton className="h-4 w-1/4 mb-4" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-2/3 mb-4" />
      <div className="flex justify-end gap-2">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-9 w-24" />
      </div>
    </CardContent>
  </Card>
);

export default function SiembraGrid({ siembras, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array(6).fill(0).map((_, i) => <SiembraSkeleton key={i} />)}
      </div>
    );
  }

  if (siembras.length === 0) {
    return (
      <div className="text-center py-12">
        <Leaf className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No hay siembras registradas
        </h3>
        <p className="text-gray-500">
          Comienza registrando tu primera siembra
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {siembras.map((siembra) => (
        <SiembraCard
          key={siembra.id}
          siembra={siembra}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
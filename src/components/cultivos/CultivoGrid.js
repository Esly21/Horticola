import React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Sprout, 
  Clock, 
  DollarSign, 
  MapPin, 
  Sun, 
  Droplets,
  Edit,
  Trash2,
  Ruler
} from "lucide-react";
import { Skeleton } from "./components/ui/skeleton";

const CultivoCard = ({ cultivo, onEdit, onDelete }) => {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 overflow-hidden">
      {cultivo.imagen && (
        <div className="h-48 bg-gray-200 relative overflow-hidden">
          <img 
            src={cultivo.imagen}
            alt={cultivo.nombre_comun}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="hidden w-full h-full bg-green-100 items-center justify-center">
            <Sprout className="w-12 h-12 text-green-500" />
          </div>
        </div>
      )}
      
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-1">
              {cultivo.nombre_comun || 'Sin nombre común'}
            </h3>
            <p className="text-sm text-gray-500 italic">
              {cultivo.nombre_cientifico}
            </p>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(cultivo)}
              className="h-8 w-8"
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(cultivo.id)}
              className="h-8 w-8 text-red-500 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {cultivo.descripcion && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {cultivo.descripcion}
          </p>
        )}

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {cultivo.iluminacion && (
            <Badge className="bg-yellow-100 text-yellow-800">
              <Sun className="w-3 h-3 mr-1" />
              Requiere luz especial
            </Badge>
          )}
          {cultivo.sector && (
            <Badge className="bg-blue-100 text-blue-800">
              <MapPin className="w-3 h-3 mr-1" />
              {cultivo.sector}
            </Badge>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          {cultivo.tiempo_cosecha && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span>{cultivo.tiempo_cosecha} días</span>
            </div>
          )}
          {cultivo.costo && (
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-gray-400" />
              <span>${cultivo.costo.toLocaleString()}</span>
            </div>
          )}
          {cultivo.tiempo_riego && (
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-gray-400" />
              <span>c/{cultivo.tiempo_riego} días</span>
            </div>
          )}
          {cultivo.profundidad_semilla && (
            <div className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-gray-400" />
              <span>{cultivo.profundidad_semilla}cm</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const CultivoSkeleton = () => (
  <Card>
    <div className="h-48 bg-gray-200 animate-pulse" />
    <CardHeader>
      <Skeleton className="h-6 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2" />
    </CardHeader>
    <CardContent>
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-2/3 mb-4" />
      <div className="flex gap-2 mb-4">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-6 w-16" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
    </CardContent>
  </Card>
);

export default function CultivoGrid({ cultivos, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array(8).fill(0).map((_, i) => (
          <CultivoSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (cultivos.length === 0) {
    return (
      <div className="text-center py-12">
        <Sprout className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No hay cultivos registrados
        </h3>
        <p className="text-gray-500 mb-4">
          Comienza agregando tu primer cultivo al catálogo
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {cultivos.map((cultivo) => (
        <CultivoCard
          key={cultivo.id}
          cultivo={cultivo}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
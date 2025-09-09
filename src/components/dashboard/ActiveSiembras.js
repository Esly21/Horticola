import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { 
  Calendar, 
  Sprout,
  DollarSign, 
  Leaf,
  ExternalLink,
  Plus
} from "lucide-react";
import { Skeleton } from "./components/ui/skeleton";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";

const SiembraCard = ({ siembra, cultivo }) => {
  const getDaysUntilHarvest = () => {
    if (!siembra.fecha_cosecha) return null;
    const today = new Date();
    const harvestDate = new Date(siembra.fecha_cosecha);
    const diffTime = harvestDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusBadge = () => {
    const daysUntilHarvest = getDaysUntilHarvest();
    if (daysUntilHarvest === null) return <Badge className="bg-gray-100 text-gray-800">Indefinido</Badge>;
    
    if (daysUntilHarvest < 0) {
      return <Badge className="bg-red-100 text-red-800">Cosecha Atrasada</Badge>;
    } else if (daysUntilHarvest <= 7) {
      return <Badge className="bg-yellow-100 text-yellow-800">Próxima Cosecha</Badge>;
    } else {
      return <Badge className="bg-green-100 text-green-800">En Desarrollo</Badge>;
    }
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-green-500">
      <CardContent className="p-4 flex gap-4 items-start">
        {cultivo?.imagen ? (
            <img 
              src={cultivo.imagen} 
              alt={cultivo.nombre_comun} 
              className="w-20 h-20 rounded-lg object-cover"
            />
          ) : (
            <div className="w-20 h-20 bg-green-50 rounded-lg flex items-center justify-center">
              <Sprout className="w-8 h-8 text-green-400" />
            </div>
          )}
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-semibold text-gray-900 leading-tight">
                {cultivo?.nombre_comun || `Siembra #${siembra.id?.slice(-6)}`}
              </h3>
              <p className="text-xs text-gray-500 italic">
                {cultivo?.nombre_cientifico}
              </p>
            </div>
            {getStatusBadge()}
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>
                {siembra.fecha_inicio 
                  ? format(new Date(siembra.fecha_inicio), 'dd/MM/yy')
                  : 'N/A'
                }
              </span>
            </div>
            {siembra.inversion > 0 && (
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                <span>${siembra.inversion.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-500">
              {siembra.fecha_cosecha && (
                <span>
                  Cosecha: {format(new Date(siembra.fecha_cosecha), 'dd/MM/yy')}
                </span>
              )}
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to={createPageUrl(`Siembras?id=${siembra.id}`)}>
                <ExternalLink className="w-3 h-3 mr-1" />
                Detalles
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function ActiveSiembras({ siembras, cultivos, asignaciones, isLoading }) {
  const getSiembrasConCultivo = () => {
    return siembras.map(siembra => {
      const asignacion = asignaciones.find(a => a.id_siembra === siembra.id);
      const cultivo = asignacion ? cultivos.find(c => c.id === asignacion.id_cultivo) : null;
      return { siembra, cultivo };
    });
  };

  const siembrasActivas = getSiembrasConCultivo();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="w-5 h-5" />
            Siembras Activas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="p-4 border rounded-lg flex gap-4">
                <Skeleton className="w-20 h-20 rounded-lg"/>
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-3 w-full" />
                  <div className="flex justify-between items-center pt-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-8 w-20" />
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
            <Leaf className="w-5 h-5 text-green-600" />
            Siembras Activas ({siembras.length})
          </CardTitle>
          <Button size="sm" asChild>
            <Link to={createPageUrl("Siembras")}>
              <Plus className="w-4 h-4 mr-1" />
              Nueva Siembra
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {siembrasActivas.length === 0 ? (
          <div className="text-center py-8">
            <Leaf className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 mb-2">No hay siembras activas</p>
            <p className="text-sm text-gray-400">Comienza registrando tu primera siembra</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-[30rem] overflow-y-auto pr-2">
            {siembrasActivas.map(({ siembra, cultivo }) => (
              <SiembraCard key={siembra.id} siembra={siembra} cultivo={cultivo} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
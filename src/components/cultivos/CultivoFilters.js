
import React from "react";
import { Button } from "./components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Filter } from "lucide-react";

export default function CultivoFilters({ filters, onFilterChange, tiposCultivo }) {
  const handleFilterChange = (filterType, value) => {
    onFilterChange(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="flex flex-wrap gap-3">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-gray-500" />
        <Select
          value={filters.tipo}
          onValueChange={(value) => handleFilterChange("tipo", value)}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            {tiposCultivo.map((tipo) => (
              <SelectItem key={tipo.id} value={tipo.id}>
                {tipo.nombre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Select
        value={filters.iluminacion}
        onValueChange={(value) => handleFilterChange("iluminacion", value)}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Iluminación" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Cualquier iluminación</SelectItem>
          <SelectItem value="true">Requiere luz especial</SelectItem>
          <SelectItem value="false">Luz natural</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.cosecha}
        onValueChange={(value) => handleFilterChange("cosecha", value)}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Tiempo cosecha" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Cualquier tiempo</SelectItem>
          <SelectItem value="short">Corto (≤30 días)</SelectItem>
          <SelectItem value="medium">Medio (31-90 días)</SelectItem>
          <SelectItem value="long">Largo (&gt;90 días)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

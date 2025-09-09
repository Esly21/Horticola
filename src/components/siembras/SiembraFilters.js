import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Filter } from "lucide-react";

export default function SiembraFilters({ filters, onFilterChange, estados }) {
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
          value={filters.estado}
          onValueChange={(value) => handleFilterChange("estado", value)}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los estados</SelectItem>
            {estados.map((estado) => (
              <SelectItem key={estado.id} value={estado.id}>
                {estado.estado}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Select
        value={filters.fecha}
        onValueChange={(value) => handleFilterChange("fecha", value)}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Fecha de inicio" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Cualquier fecha</SelectItem>
          <SelectItem value="week">Esta semana</SelectItem>
          <SelectItem value="month">Este mes</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
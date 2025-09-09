import React, { useState, useEffect, useCallback } from "react";
import { Cultivo, TipoCultivo } from "../entities/all";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import CultivoGrid from "../components/cultivos/CultivoGrid";
import CultivoForm from "../components/cultivos/CultivoForm";
import CultivoFilters from "../components/cultivos/CultivoFilters";
import { Plus, Search } from "lucide-react";
export default function Cultivos() {
  const [cultivos, setCultivos] = useState([]);
  const [filteredCultivos, setFilteredCultivos] = useState([]);
  const [tiposCultivo, setTiposCultivo] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCultivo, setEditingCultivo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    tipo: "all",
    iluminacion: "all",
    cosecha: "all"
  });

  useEffect(() => {
    loadData();
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = cultivos;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(cultivo =>
        cultivo.nombre_comun?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cultivo.nombre_cientifico?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Type filter
    if (filters.tipo !== "all") {
      filtered = filtered.filter(cultivo => cultivo.id_tipo_cultivo === filters.tipo);
    }

    // Illumination filter
    if (filters.iluminacion !== "all") {
      const needsLight = filters.iluminacion === "true";
      filtered = filtered.filter(cultivo => cultivo.iluminacion === needsLight);
    }

    // Harvest time filter
    if (filters.cosecha !== "all") {
      filtered = filtered.filter(cultivo => {
        const tiempo = cultivo.tiempo_cosecha || 0;
        if (filters.cosecha === "short") return tiempo <= 30;
        if (filters.cosecha === "medium") return tiempo > 30 && tiempo <= 90;
        if (filters.cosecha === "long") return tiempo > 90;
        return true;
      });
    }

    setFilteredCultivos(filtered);
  }, [cultivos, searchTerm, filters]);

  useEffect(() => {
    applyFilters();
  }, [cultivos, searchTerm, filters, applyFilters]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [cultivosData, tiposData] = await Promise.all([
        Cultivo.list("-created_date"),
        TipoCultivo.list()
      ]);
      setCultivos(cultivosData);
      setTiposCultivo(tiposData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const handleSubmit = async (cultivoData) => {
    try {
      if (editingCultivo) {
        await Cultivo.update(editingCultivo.id, cultivoData);
      } else {
        await Cultivo.create(cultivoData);
      }
      setShowForm(false);
      setEditingCultivo(null);
      loadData();
    } catch (error) {
      console.error("Error saving cultivo:", error);
    }
  };

  const handleEdit = (cultivo) => {
    setEditingCultivo(cultivo);
    setShowForm(true);
  };

  const handleDelete = async (cultivoId) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este cultivo?")) {
      try {
        await Cultivo.delete(cultivoId);
        loadData();
      } catch (error) {
        console.error("Error deleting cultivo:", error);
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Gestión de Cultivos
          </h1>
          <p className="text-gray-600">
            Administra el catálogo de cultivos disponibles
          </p>
        </div>
        <Button 
          onClick={() => setShowForm(true)}
          className="bg-green-600 hover:bg-green-700"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nuevo Cultivo
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar por nombre común o científico..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <CultivoFilters
          filters={filters}
          onFilterChange={setFilters}
          tiposCultivo={tiposCultivo}
        />
      </div>

      {/* Results Summary */}
      <div className="flex items-center gap-4 text-sm text-gray-600">
        <span>
          Mostrando {filteredCultivos.length} de {cultivos.length} cultivos
        </span>
        {(searchTerm || Object.values(filters).some(f => f !== "all")) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchTerm("");
              setFilters({ tipo: "all", iluminacion: "all", cosecha: "all" });
            }}
          >
            Limpiar filtros
          </Button>
        )}
      </div>

      {/* Cultivos Grid */}
      <CultivoGrid
        cultivos={filteredCultivos}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      {showForm && (
        <CultivoForm
          cultivo={editingCultivo}
          tiposCultivo={tiposCultivo}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingCultivo(null);
          }}
        />
      )}
    </div>
  );
}

import { useState, useEffect, useCallback } from "react";
import { 
  Siembra, 
  Cultivo, 
  AsignaSiembra,
  EstadoSiembra,
  User as UserEntity
} from "../entities/all";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { 
  Plus, 
  Search, 
  //Filter
} from "lucide-react";

import SiembraGrid from "../components/siembras/SiembraGrid";
import SiembraForm from "../components/siembras/SiembraForm";
import SiembraFilters from "../components/siembras/SiembraFilters";

export default function Siembras() {
  const [siembras, setSiembras] = useState([]);
  const [filteredSiembras, setFilteredSiembras] = useState([]);
  const [cultivos, setCultivos] = useState([]);
  const [estados, setEstados] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSiembra, setEditingSiembra] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    estado: "all",
    fecha: "all"
  });
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = siembras;

    if (searchTerm) {
      filtered = filtered.filter(siembra =>
        siembra.notas?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        siembra.id?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filters.estado !== "all") {
      filtered = filtered.filter(siembra => siembra.id_estado_siembra === filters.estado);
    }
    
    if (filters.fecha !== "all") {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      if (filters.fecha === "week") {
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());
        filtered = filtered.filter(siembra => siembra.fecha_inicio && new Date(siembra.fecha_inicio) >= startOfWeek);
      } else if (filters.fecha === "month") {
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        filtered = filtered.filter(siembra => siembra.fecha_inicio && new Date(siembra.fecha_inicio) >= startOfMonth);
      }
    }

    setFilteredSiembras(filtered);
  }, [siembras, searchTerm, filters]);
  
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [userData, siembrasData, cultivosData, estadosData] = await Promise.all([
        UserEntity.me().catch(() => null),
        Siembra.list("-created_date"),
        Cultivo.list(),
        EstadoSiembra.list()
      ]);
      
      setUser(userData);
      setSiembras(siembrasData);
      setCultivos(cultivosData);
      setEstados(estadosData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const handleSubmit = async (siembraData) => {
    try {
      if (editingSiembra) {
        await Siembra.update(editingSiembra.id, siembraData);
      } else {
        const newSiembra = await Siembra.create({
          ...siembraData,
          id_usuario: user?.id,
        });
        
        if (siembraData.id_cultivo) {
          await AsignaSiembra.create({
            id_siembra: newSiembra.id,
            id_cultivo: siembraData.id_cultivo
          });
        }
      }
      setShowForm(false);
      setEditingSiembra(null);
      loadData();
    } catch (error) {
      console.error("Error saving siembra:", error);
    }
  };

  const handleEdit = (siembra) => {
    setEditingSiembra(siembra);
    setShowForm(true);
  };

  const handleDelete = async (siembraId) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta siembra?")) {
      try {
        await Siembra.delete(siembraId);
        loadData();
      } catch (error) {
        console.error("Error deleting siembra:", error);
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Gestión de Siembras
          </h1>
          <p className="text-gray-600">
            Controla el ciclo completo de tus siembras desde inicio hasta cosecha
          </p>
        </div>
        <Button 
          onClick={() => { setEditingSiembra(null); setShowForm(true); }}
          className="bg-green-600 hover:bg-green-700"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nueva Siembra
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar siembras por notas o ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <SiembraFilters
          filters={filters}
          onFilterChange={setFilters}
          estados={estados}
        />
      </div>

      <SiembraGrid
        siembras={filteredSiembras}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {showForm && (
        <SiembraForm
          siembra={editingSiembra}
          cultivos={cultivos}
          estados={estados}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingSiembra(null);
          }}
        />
      )}
    </div>
  );
}
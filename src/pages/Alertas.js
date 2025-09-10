import React, { useState, useEffect, useCallback } from "react";
//import { Alerta, Estado, Siembra } from "./entities/all";
//import { Button } from "./components/ui/button";
import { Input } from "../components/ui/input";
import { 
  Bell, 
  Search, 
  Filter,
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Edit,
  Trash2
} from "lucide-react";
import AlertaCard from "../../../horticola/src/components/alertas/AlertaCard";
import AlertaDetalles from "../../../horticola/src/components/alertas/AlertaDetalles";

export default function Alertas() {
  const [alertas, setAlertas] = useState([]);
  const [filteredAlertas, setFilteredAlertas] = useState([]);
  const [estados, setEstados] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    severidad: "all",
    estado: "all"
  });
  const [selectedAlerta, setSelectedAlerta] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = alertas;

    if (searchTerm) {
      filtered = filtered.filter(alerta =>
        alerta.titulo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alerta.mensaje?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filters.severidad !== "all") {
      filtered = filtered.filter(alerta => alerta.severidad === filters.severidad);
    }

    if (filters.estado !== "all") {
      const estadoObj = estados.find(e => e.tipo === filters.estado);
      if (estadoObj) {
        filtered = filtered.filter(alerta => alerta.id_estado === estadoObj.id);
      }
    }

    setFilteredAlertas(filtered);
  }, [alertas, searchTerm, filters, estados]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [alertasData, estadosData] = await Promise.all([
        Alerta.list("-fecha"),
        Estado.list()
      ]);
      setEstados(estadosData);

      if (alertasData.length === 0 && estadosData.length > 0) {
        const pendienteState = estadosData.find(e => e.tipo === 'Pendiente');
        const resueltaState = estadosData.find(e => e.tipo === 'Resuelta');
        
        const mockAlertas = [
          {
            id: '1',
            titulo: 'Temperatura Crítica',
            mensaje: 'Temperatura crítica detectada en Sector A - Parcela 1 (35°C). Se requiere acción inmediata.',
            fecha: new Date().toISOString(),
            severidad: 'critical',
            id_estado: pendienteState?.id
          },
          {
            id: '2',
            titulo: 'Humedad Baja',
            mensaje: 'Humedad del suelo baja en cultivo de tomates. Nivel actual: 25%.',
            fecha: new Date(Date.now() - 3600000).toISOString(),
            severidad: 'warning',
            id_estado: pendienteState?.id
          },
          {
            id: '3',
            titulo: 'Sensor de pH Desconectado',
            mensaje: 'Sensor de pH en invernadero principal ha perdido conexión. Última lectura hace 1 hora.',
            fecha: new Date(Date.now() - 7200000).toISOString(),
            severidad: 'critical',
            id_estado: resueltaState?.id
          },
          {
            id: '4',
            titulo: 'Riego Completado',
            mensaje: 'Riego programado para el Sector B fue completado exitosamente.',
            fecha: new Date(Date.now() - 10800000).toISOString(),
            severidad: 'info',
            id_estado: resueltaState?.id
          }
        ];
        setAlertas(mockAlertas);
      } else {
        setAlertas(alertasData);
      }
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const handleShowDetails = (alerta) => setSelectedAlerta(alerta);
  const handleCloseDetails = () => setSelectedAlerta(null);

  const handleUpdateStatus = async (alertaId, nuevoEstadoTipo) => {
    const estado = estados.find(e => e.tipo === nuevoEstadoTipo);
    if (!estado) {
        console.error(`Estado "${nuevoEstadoTipo}" no encontrado.`);
        return;
    }
    await Alerta.update(alertaId, { id_estado: estado.id });
    handleCloseDetails();
    loadData();
  };
  
  const getAlertStats = () => {
    const resueltaId = estados.find(e => e.tipo === 'Resuelta')?.id;
    return {
      total: filteredAlertas.length,
      critical: filteredAlertas.filter(a => a.severidad === 'critical' && a.id_estado !== resueltaId).length,
      warning: filteredAlertas.filter(a => a.severidad === 'warning' && a.id_estado !== resueltaId).length,
      pending: filteredAlertas.filter(a => a.id_estado !== resueltaId).length
    };
  };

  const stats = getAlertStats();

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Centro de Alertas
          </h1>
          <p className="text-gray-600">
            Gestiona todas las notificaciones y alertas del sistema
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* ... Stats cards updated ... */}
        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center gap-3">
            <Bell className="w-8 h-8 text-blue-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
              <p className="text-sm text-gray-600">Alertas Pendientes</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.critical}</p>
              <p className="text-sm text-gray-600">Críticas Activas</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-yellow-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.warning}</p>
              <p className="text-sm text-gray-600">Advertencias Activas</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{filteredAlertas.length - stats.pending}</p>
              <p className="text-sm text-gray-600">Resueltas</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar por título o mensaje..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-3">
          <select
            value={filters.severidad}
            onChange={(e) => setFilters({...filters, severidad: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">Todas las severidades</option>
            <option value="critical">Críticas</option>
            <option value="warning">Advertencias</option>
            <option value="info">Informativas</option>
          </select>
          <select
            value={filters.estado}
            onChange={(e) => setFilters({...filters, estado: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">Todos los estados</option>
            <option value="Pendiente">Pendientes</option>
            <option value="Resuelta">Resueltas</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredAlertas.map((alerta) => {
          const estado = estados.find(e => e.id === alerta.id_estado);
          return (
            <AlertaCard
              key={alerta.id}
              alerta={alerta}
              estado={estado}
              onShowDetails={handleShowDetails}
            />
          );
        })}
      </div>

      {filteredAlertas.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No hay alertas
          </h3>
          <p className="text-gray-500">
            Todo está en orden
          </p>
        </div>
      )}

      {selectedAlerta && (
        <AlertaDetalles
          alerta={selectedAlerta}
          estado={estados.find(e => e.id === selectedAlerta.id_estado)}
          show={!!selectedAlerta}
          onClose={handleCloseDetails}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
}

import React, { useState, useEffect, useCallback } from "react";
import { 
  Bitacora, 
  TipoReporte, 
  //Siembra
} from "../entities/all";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { 
  FileText, 
  Search, 
  Tag,
  Calendar,
  //BarChart3,
  //Plus,
  Thermometer,
  Droplets,
  Download, // Added Download icon
  //Edit,
  //Trash2
} from "lucide-react";
import { format } from "date-fns";

export default function Reportes() {
  const [bitacoras, setBitacoras] = useState([]);
  const [filteredBitacoras, setFilteredBitacoras] = useState([]);
  const [tiposReporte, setTiposReporte] = useState([]); // New state for report types
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = bitacoras;

    if (searchTerm) {
      filtered = filtered.filter(bitacora =>
        bitacora.observaciones?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bitacora.crecimiento?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBitacoras(filtered);
  }, [bitacoras, searchTerm]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [bitacorasData, tiposReporteData] = await Promise.all([ // Fetch both bitacoras and report types
        Bitacora.list("-fecha_seguimiento"),
        TipoReporte.list()
      ]);
      
      const finalTiposReporte = tiposReporteData.length > 0 ? tiposReporteData : [
        { id: 'tipo1', tipo: 'Seguimiento Semanal', descripcion: 'Reporte periódico del estado del cultivo.' },
        { id: 'tipo2', tipo: 'Aplicación de Nutrientes', descripcion: 'Registro de fertilizantes y nutrientes aplicados.' },
        { id: 'tipo3', tipo: 'Detección de Plaga', descripcion: 'Alerta y seguimiento de plagas o enfermedades.' }
      ];
      setTiposReporte(finalTiposReporte); // Set report types

      // Mock data if no bitacoras, updated with id_siembra and id_tipo_reporte
      const mockBitacoras = bitacorasData.length === 0 ? [
        {
          id: '1',
          id_siembra: 'siembra1',
          id_tipo_reporte: 'tipo1',
          fecha_seguimiento: new Date().toISOString().split('T')[0],
          crecimiento: 'Excelente desarrollo',
          observaciones: 'Las plantas de tomate muestran un crecimiento saludable. Se observan primeros frutos.',
          temperatura_actual: 24.5,
          humedad_actual: 68.2
        },
        {
          id: '2',
          id_siembra: 'siembra1',
          id_tipo_reporte: 'tipo2',
          fecha_seguimiento: new Date(Date.now() - 86400000).toISOString().split('T')[0],
          crecimiento: 'Desarrollo normal',
          observaciones: 'Aplicación de nutrientes completada. Riego ajustado según condiciones climáticas.',
          temperatura_actual: 22.8,
          humedad_actual: 72.1
        },
        {
          id: '3',
          id_siembra: 'siembra2',
          id_tipo_reporte: 'tipo3',
          fecha_seguimiento: new Date(Date.now() - 172800000).toISOString().split('T')[0],
          crecimiento: 'Lento crecimiento',
          observaciones: 'Se detectó ligera deficiencia de nitrógeno y presencia de mosca blanca. Programado tratamiento.',
          temperatura_actual: 21.3,
          humedad_actual: 75.8
        }
      ] : bitacorasData;

      setBitacoras(mockBitacoras);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const getStats = () => {
    const total = filteredBitacoras.length;
    const thisWeek = filteredBitacoras.filter(b => {
      const reportDate = new Date(b.fecha_seguimiento);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return reportDate >= weekAgo;
    }).length;

    const avgTemp = filteredBitacoras.reduce((sum, b) => sum + (b.temperatura_actual || 0), 0) / total || 0;
    const avgHumidity = filteredBitacoras.reduce((sum, b) => sum + (b.humedad_actual || 0), 0) / total || 0;

    return { total, thisWeek, avgTemp: avgTemp.toFixed(1), avgHumidity: avgHumidity.toFixed(1) };
  };
  
  const handlePrintReport = (reportId) => {
    const reportElement = document.getElementById(`report-card-${reportId}`);
    if (!reportElement) return;

    document.body.classList.add('printing-active');
    reportElement.classList.add('printable-content');

    const cleanup = () => {
      document.body.classList.remove('printing-active');
      reportElement.classList.remove('printable-content');
      window.removeEventListener('afterprint', cleanup);
    };

    window.addEventListener('afterprint', cleanup);
    window.print();
  };

  const stats = getStats();

  const ReporteCard = ({ bitacora, tipo, onPrint }) => ( // 'tipo' prop added
    <Card id={`report-card-${bitacora.id}`} className="hover:shadow-lg transition-all duration-300 border-l-4 border-blue-500">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-900">
                Reporte de Siembra #{bitacora.id_siembra?.slice(-6)} {/* Updated title to include siembra ID */}
              </h3>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>
                {bitacora.fecha_seguimiento 
                  ? format(new Date(bitacora.fecha_seguimiento), 'dd/MM/yyyy')
                  : 'Sin fecha'
                }
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {tipo && ( // Conditionally render badge for report type
              <Badge variant="outline" className="border-blue-300 text-blue-800">
                <Tag className="w-3 h-3 mr-1" />
                {tipo.tipo}
              </Badge>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onPrint(bitacora.id)}
              className="w-8 h-8 no-print"
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {bitacora.crecimiento && (
          <Badge className="bg-green-100 text-green-800 mb-3">
            {bitacora.crecimiento}
          </Badge>
        )}

        {bitacora.observaciones && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {bitacora.observaciones}
          </p>
        )}

        <div className="flex items-center gap-4 text-sm">
          {bitacora.temperatura_actual && (
            <div className="flex items-center gap-1 text-red-600">
              <Thermometer className="w-4 h-4" />
              <span>{bitacora.temperatura_actual}°C</span>
            </div>
          )}
          {bitacora.humedad_actual && (
            <div className="flex items-center gap-1 text-blue-600">
              <Droplets className="w-4 h-4" />
              <span>{bitacora.humedad_actual}%</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
       <style>
        {`
          @media print {
            body.printing-active > *:not(.printable-content) {
              display: none !important;
            }
            .printable-content {
              display: block !important;
              position: absolute;
              top: 20px;
              left: 20px;
              right: 20px;
              width: auto;
              box-shadow: none !important;
              border: 1px solid #ddd;
            }
            .no-print {
              display: none !important;
            }
          }
        `}
      </style>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 no-print">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Reportes y Bitácoras
          </h1>
          <p className="text-gray-600">
            Documenta y analiza el progreso de tus cultivos
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 no-print">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-sm text-gray-600">Total Reportes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.thisWeek}</p>
                <p className="text-sm text-gray-600">Esta Semana</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Thermometer className="w-8 h-8 text-red-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.avgTemp}°C</p>
                <p className="text-sm text-gray-600">Temp. Promedio</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Droplets className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.avgHumidity}%</p>
                <p className="text-sm text-gray-600">Humedad Promedio</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="relative no-print">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Buscar en observaciones y estado de crecimiento..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBitacoras.map((bitacora) => {
          // Find the corresponding tipo de reporte
          const tipo = tiposReporte.find(tr => tr.id === bitacora.id_tipo_reporte);
          return <ReporteCard key={bitacora.id} bitacora={bitacora} tipo={tipo} onPrint={handlePrintReport} />; // Pass tipo to ReporteCard
        })}
      </div>

      {filteredBitacoras.length === 0 && !isLoading && (
        <div className="text-center py-12 no-print">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No hay reportes registrados
          </h3>
          <p className="text-gray-500">
            Comienza documentando el progreso de tus cultivos
          </p>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from "react";
import { 
  TipoCultivo,
  EstadoSiembra,
  //Nutriente,
  //Aplicacion,
  User as UserEntity
} from "../entities/all";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { 
  Settings, 
  User,
  Database,
  Save,
  Plus,
  Edit,
  Trash2
} from "lucide-react";

export default function Configuracion() {
  const [activeTab, setActiveTab] = useState("general");
  const [user, setUserData] = useState(null);
  const [tiposCultivo, setTiposCultivo] = useState([]);
  const [estadosSiembra, setEstadosSiembra] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [settings, setSettings] = useState({
    systemName: "SmartGarden",
    timezone: "America/Mexico_City",
    language: "es",
    autoBackup: true,
    maintenanceMode: false,
    dataRetentionDays: 365
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [userData, tipos, estados] = await Promise.all([
        UserEntity.me().catch(() => null),
        TipoCultivo.list(),
        EstadoSiembra.list()
      ]);
      
      setUserData(userData);
      setTiposCultivo(tipos);
      setEstadosSiembra(estados);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const tabs = [
    {
      id: "general",
      label: "General",
      icon: Settings,
      description: "Configuraciones generales del sistema"
    },
    {
      id: "catalog",
      label: "Catálogos",
      icon: Database,
      description: "Gestión de tipos y categorías"
    },
    {
      id: "user",
      label: "Usuario",
      icon: User,
      description: "Perfil y preferencias"
    }
  ];

  const handleSaveSettings = async () => {
    try {
      console.log("Settings saved:", settings);
      alert("Configuración guardada exitosamente");
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  const handleAddTipo = async () => {
    const nombre = prompt("Nombre del nuevo tipo de cultivo:");
    if (nombre && nombre.trim()) {
      try {
        await TipoCultivo.create({ nombre: nombre.trim() });
        loadData();
      } catch (error) {
        console.error("Error adding tipo cultivo:", error);
      }
    }
  };

  const handleAddEstado = async () => {
    const estado = prompt("Nombre del nuevo estado de siembra:");
    if (estado && estado.trim()) {
      try {
        await EstadoSiembra.create({ estado: estado.trim() });
        loadData();
      } catch (error) {
        console.error("Error adding estado siembra:", error);
      }
    }
  };

  const CatalogSection = ({ title, items, onAdd, entityType }) => (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            {title}
          </CardTitle>
          <Button size="sm" onClick={onAdd}>
            <Plus className="w-4 h-4 mr-1" />
            Agregar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-gray-500">No hay elementos registrados</p>
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium">
                  {item.nombre || item.estado || item.tipo}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-500 hover:text-red-700"
                    onClick={async () => {
                      if (window.confirm("¿Eliminar este elemento?")) {
                        try {
                          if (entityType === 'TipoCultivo') {
                            await TipoCultivo.delete(item.id);
                          } else if (entityType === 'EstadoSiembra') {
                            await EstadoSiembra.delete(item.id);
                          }
                          loadData();
                        } catch (error) {
                          console.error("Error deleting:", error);
                        }
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "general":
        return (
          <Card>
            <CardHeader>
              <CardTitle>Configuración General</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="systemName">Nombre del Sistema</Label>
                  <Input
                    id="systemName"
                    value={settings.systemName}
                    onChange={(e) => setSettings({...settings, systemName: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="timezone">Zona Horaria</Label>
                  <Select
                    value={settings.timezone}
                    onValueChange={(value) => setSettings({...settings, timezone: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/Mexico_City">México (GMT-6)</SelectItem>
                      <SelectItem value="America/New_York">Nueva York (GMT-5)</SelectItem>
                      <SelectItem value="Europe/Madrid">Madrid (GMT+1)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Respaldo Automático</Label>
                    <p className="text-sm text-gray-500">
                      Crear respaldos automáticos de los datos del sistema
                    </p>
                  </div>
                  <Switch
                    checked={settings.autoBackup}
                    onCheckedChange={(checked) => setSettings({...settings, autoBackup: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Modo Mantenimiento</Label>
                    <p className="text-sm text-gray-500">
                      Activar modo de mantenimiento para actualizaciones
                    </p>
                  </div>
                  <Switch
                    checked={settings.maintenanceMode}
                    onCheckedChange={(checked) => setSettings({...settings, maintenanceMode: checked})}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveSettings} className="bg-green-600 hover:bg-green-700">
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Configuración
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case "catalog":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CatalogSection
                title="Tipos de Cultivo"
                items={tiposCultivo}
                onAdd={handleAddTipo}
                entityType="TipoCultivo"
              />
              <CatalogSection
                title="Estados de Siembra"
                items={estadosSiembra}
                onAdd={handleAddEstado}
                entityType="EstadoSiembra"
              />
            </div>
          </div>
        );

      case "user":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Información del Usuario
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {user ? (
                <div className="space-y-4">
                  <div>
                    <Label>Nombre Completo</Label>
                    <Input value={user.full_name} readOnly />
                  </div>
                  <div>
                    <Label>Correo Electrónico</Label>
                    <Input value={user.email} readOnly />
                  </div>
                  <div>
                    <Label>Rol</Label>
                    <Input value={user.role} readOnly />
                  </div>
                  <p className="text-sm text-gray-500">
                    Para cambiar la información del usuario, contacta al administrador del sistema.
                  </p>
                </div>
              ) : (
                <p className="text-gray-500">Cargando información del usuario...</p>
              )}
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Configuración del Sistema
        </h1>
        <p className="text-gray-600">
          Personaliza y gestiona las opciones del sistema agrícola
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <div>
                  <div className="font-medium">{tab.label}</div>
                  <div className="text-xs text-gray-500">{tab.description}</div>
                </div>
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
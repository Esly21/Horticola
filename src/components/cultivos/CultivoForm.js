import React, { useState } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Switch } from "./components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./components/ui/dialog";
import { Card, CardContent } from "./components/ui/card";

export default function CultivoForm({ cultivo, tiposCultivo, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(cultivo || {
    nombre_cientifico: "",
    nombre_comun: "",
    descripcion: "",
    imagen: "",
    id_tipo_cultivo: "",
    tiempo_riego: 0,
    tiempo_cosecha: 0,
    profundidad_semilla: 0,
    iluminacion: false,
    costo: 0,
    sector: "",
    parcela: "",
    cantidad_de_plantas: 0
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {cultivo ? 'Editar Cultivo' : 'Nuevo Cultivo'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Información Básica</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nombre_cientifico">Nombre Científico *</Label>
                  <Input
                    id="nombre_cientifico"
                    value={formData.nombre_cientifico}
                    onChange={(e) => handleChange("nombre_cientifico", e.target.value)}
                    placeholder="Ej: Solanum lycopersicum"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="nombre_comun">Nombre Común</Label>
                  <Input
                    id="nombre_comun"
                    value={formData.nombre_comun}
                    onChange={(e) => handleChange("nombre_comun", e.target.value)}
                    placeholder="Ej: Tomate"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  value={formData.descripcion}
                  onChange={(e) => handleChange("descripcion", e.target.value)}
                  placeholder="Descripción del cultivo..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="id_tipo_cultivo">Tipo de Cultivo</Label>
                  <Select
                    value={formData.id_tipo_cultivo}
                    onValueChange={(value) => handleChange("id_tipo_cultivo", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      {tiposCultivo.map((tipo) => (
                        <SelectItem key={tipo.id} value={tipo.id}>
                          {tipo.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="imagen">URL de Imagen</Label>
                  <Input
                    id="imagen"
                    value={formData.imagen}
                    onChange={(e) => handleChange("imagen", e.target.value)}
                    placeholder="https://ejemplo.com/imagen.jpg"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Parámetros de Cultivo</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tiempo_cosecha">Tiempo de Cosecha (días)</Label>
                  <Input
                    id="tiempo_cosecha"
                    type="number"
                    min="0"
                    value={formData.tiempo_cosecha}
                    onChange={(e) => handleChange("tiempo_cosecha", parseInt(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <Label htmlFor="tiempo_riego">Tiempo de Riego (días)</Label>
                  <Input
                    id="tiempo_riego"
                    type="number"
                    min="0"
                    value={formData.tiempo_riego}
                    onChange={(e) => handleChange("tiempo_riego", parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="profundidad_semilla">Profundidad de Siembra (cm)</Label>
                  <Input
                    id="profundidad_semilla"
                    type="number"
                    min="0"
                    step="0.1"
                    value={formData.profundidad_semilla}
                    onChange={(e) => handleChange("profundidad_semilla", parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <Label htmlFor="cantidad_de_plantas">Cantidad de Plantas</Label>
                  <Input
                    id="cantidad_de_plantas"
                    type="number"
                    min="0"
                    value={formData.cantidad_de_plantas}
                    onChange={(e) => handleChange("cantidad_de_plantas", parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="costo">Costo Estimado</Label>
                  <Input
                    id="costo"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.costo}
                    onChange={(e) => handleChange("costo", parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="iluminacion"
                    checked={formData.iluminacion}
                    onCheckedChange={(checked) => handleChange("iluminacion", checked)}
                  />
                  <Label htmlFor="iluminacion">Requiere Iluminación Especial</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Ubicación</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="sector">Sector</Label>
                  <Input
                    id="sector"
                    value={formData.sector}
                    onChange={(e) => handleChange("sector", e.target.value)}
                    placeholder="Ej: Sector A"
                  />
                </div>
                <div>
                  <Label htmlFor="parcela">Parcela</Label>
                  <Input
                    id="parcela"
                    value={formData.parcela}
                    onChange={(e) => handleChange("parcela", e.target.value)}
                    placeholder="Ej: Parcela 1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-3 pt-6">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">
              {cultivo ? 'Actualizar' : 'Crear'} Cultivo
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
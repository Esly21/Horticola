import React, { useState } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./components/ui/dialog";
import { Card, CardContent } from "./components/ui/card";

export default function SiembraForm({ siembra, cultivos, estados, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(siembra || {
    fecha_inicio: "",
    fecha_cosecha: "",
    inversion: 0,
    notas: "",
    id_cultivo: "",
    id_estado_siembra: ""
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
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {siembra ? 'Editar Siembra' : 'Nueva Siembra'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="id_cultivo">Cultivo Asociado</Label>
              <Select
                value={formData.id_cultivo}
                onValueChange={(value) => handleChange("id_cultivo", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar cultivo" />
                </SelectTrigger>
                <SelectContent>
                  {cultivos.map((cultivo) => (
                    <SelectItem key={cultivo.id} value={cultivo.id}>
                      {cultivo.nombre_comun}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="id_estado_siembra">Estado</Label>
              <Select
                value={formData.id_estado_siembra}
                onValueChange={(value) => handleChange("id_estado_siembra", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  {estados.map((estado) => (
                    <SelectItem key={estado.id} value={estado.id}>
                      {estado.estado}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fecha_inicio">Fecha de Inicio</Label>
              <Input
                id="fecha_inicio"
                type="date"
                value={formData.fecha_inicio}
                onChange={(e) => handleChange("fecha_inicio", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="fecha_cosecha">Fecha de Cosecha (Estimada)</Label>
              <Input
                id="fecha_cosecha"
                type="date"
                value={formData.fecha_cosecha}
                onChange={(e) => handleChange("fecha_cosecha", e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="inversion">Inversión ($)</Label>
            <Input
              id="inversion"
              type="number"
              min="0"
              step="0.01"
              value={formData.inversion}
              onChange={(e) => handleChange("inversion", parseFloat(e.target.value) || 0)}
              placeholder="0.00"
            />
          </div>

          <div>
            <Label htmlFor="notas">Notas Adicionales</Label>
            <Textarea
              id="notas"
              value={formData.notas}
              onChange={(e) => handleChange("notas", e.target.value)}
              placeholder="Detalles sobre la siembra, ubicación, etc."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">
              {siembra ? 'Actualizar' : 'Crear'} Siembra
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
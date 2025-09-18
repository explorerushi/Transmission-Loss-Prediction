// components/features/ParameterInput.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Parameters } from '@/types';

interface ParameterInputProps {
  parameters: Parameters;
  handleParameterChange: (name: keyof Parameters, value: any) => void;
  onCalculate: () => void;
}

export const ParameterInput: React.FC<ParameterInputProps> = ({
  parameters,
  handleParameterChange,
  onCalculate,
}) => {
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">System Parameters</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pipe Diameter */}
          <div className="space-y-2">
            <Label htmlFor="pipeDiameter">Pipe Diameter (mm)</Label>
            <div className="flex items-center space-x-2">
              <Slider
                id="pipeDiameter"
                min={10}
                max={200}
                step={1}
                value={[parameters.pipeDiameter]}
                onValueChange={(val) =>
                  handleParameterChange('pipeDiameter', val[0])
                }
              />
              <span className="w-12 text-sm">{parameters.pipeDiameter}</span>
            </div>
          </div>

          {/* Grain Size */}
          <div className="space-y-2">
            <Label htmlFor="grainSize">Grain Size (mm)</Label>
            <div className="flex items-center space-x-2">
              <Slider
                id="grainSize"
                min={0}
                max={10}
                step={0.1}
                value={[parameters.grainSize]}
                onValueChange={(val) =>
                  handleParameterChange('grainSize', val[0])
                }
              />
              <span className="w-12 text-sm">{parameters.grainSize}</span>
            </div>
          </div>

          {/* Wall Thickness */}
          <div className="space-y-2">
            <Label htmlFor="wallThickness">Wall Thickness (mm)</Label>
            <div className="flex items-center space-x-2">
              <Slider
                id="wallThickness"
                min={1}
                max={10}
                step={0.1}
                value={[parameters.wallThickness]}
                onValueChange={(val) =>
                  handleParameterChange('wallThickness', val[0])
                }
              />
              <span className="w-12 text-sm">{parameters.wallThickness}</span>
            </div>
          </div>

          {/* Vorticity */}
          <div className="space-y-2">
            <Label htmlFor="vorticity">Vorticity (1/s)</Label>
            <Input
              id="vorticity"
              type="number"
              value={parameters.vorticity}
              onChange={(e) =>
                handleParameterChange('vorticity', parseFloat(e.target.value))
              }
            />
          </div>

          {/* Muffler Length */}
          <div className="space-y-2">
            <Label htmlFor="mufflerLength">Muffler Length (mm)</Label>
            <div className="flex items-center space-x-2">
              <Slider
                id="mufflerLength"
                min={100}
                max={1000}
                step={10}
                value={[parameters.mufflerLength]}
                onValueChange={(val) =>
                  handleParameterChange('mufflerLength', val[0])
                }
              />
              <span className="w-12 text-sm">{parameters.mufflerLength}</span>
            </div>
          </div>

          {/* Porosity */}
          <div className="space-y-2">
            <Label htmlFor="porosity">Porosity (0–1)</Label>
            <div className="flex items-center space-x-2">
              <Slider
                id="porosity"
                min={0}
                max={1}
                step={0.01}
                value={[parameters.porosity]}
                onValueChange={(val) =>
                  handleParameterChange('porosity', val[0])
                }
              />
              <span className="w-12 text-sm">{parameters.porosity}</span>
            </div>
          </div>

          {/* Material Type */}
          <div className="space-y-2">
            <Label htmlFor="materialType">Material Type</Label>
            <Select
              value={parameters.materialType}
              onValueChange={(val) =>
                handleParameterChange('materialType', val)
              }
            >
              <SelectTrigger id="materialType">
                <SelectValue placeholder="Select material" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="steel">Steel</SelectItem>
                <SelectItem value="aluminum">Aluminum</SelectItem>
                <SelectItem value="copper">Copper</SelectItem>
                <SelectItem value="composite">Composite</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Perforation Thickness */}
          <div className="space-y-2">
            <Label htmlFor="perforationThickness">Perforation Thickness (mm)</Label>
            <div className="flex items-center space-x-2">
              <Slider
                id="perforationThickness"
                min={0}
                max={10}
                step={0.1}
                value={[parameters.perforationThickness]}
                onValueChange={(val) =>
                  handleParameterChange('perforationThickness', val[0])
                }
              />
              <span className="w-12 text-sm">
                {parameters.perforationThickness}
              </span>
            </div>
          </div>

          {/* Density */}
          <div className="space-y-2">
            <Label htmlFor="density">Density (kg/m³)</Label>
            <Input
              id="density"
              type="number"
              step="0.01"
              value={parameters.density}
              onChange={(e) =>
                handleParameterChange('density', parseFloat(e.target.value))
              }
            />
          </div>

          {/* Perforation Density */}
          <div className="space-y-2">
            <Label htmlFor="perforationDensity">Perforation Density (holes/in²)</Label>
            <Input
              id="perforationDensity"
              type="number"
              value={parameters.perforationDensity}
              onChange={(e) =>
                handleParameterChange(
                  'perforationDensity',
                  parseInt(e.target.value)
                )
              }
            />
          </div>

          {/* Viscosity */}
          <div className="space-y-2">
            <Label htmlFor="viscosity">Viscosity (Pa·s)</Label>
            <Input
              id="viscosity"
              type="number"
              step="0.001"
              value={parameters.viscosity}
              onChange={(e) =>
                handleParameterChange('viscosity', parseFloat(e.target.value))
              }
            />
          </div>

          {/* Velocity */}
          <div className="space-y-2">
            <Label htmlFor="velocity">Velocity (m/s)</Label>
            <div className="flex items-center space-x-2">
              <Slider
                id="velocity"
                min={0}
                max={50}
                step={0.5}
                value={[parameters.velocity]}
                onValueChange={(val) => handleParameterChange('velocity', val[0])}
              />
              <span className="w-12 text-sm">{parameters.velocity}</span>
            </div>
          </div>

          {/* Mach Number */}
          <div className="space-y-2">
            <Label htmlFor="mechNumber">Mach Number</Label>
            <Input
              id="mechNumber"
              type="number"
              step="0.001"
              value={parameters.mechNumber}
              onChange={(e) =>
                handleParameterChange('mechNumber', parseFloat(e.target.value))
              }
            />
          </div>

          {/* Stiffness */}
          <div className="space-y-2">
            <Label htmlFor="stiffness">Stiffness (N/m)</Label>
            <Input
              id="stiffness"
              type="number"
              value={parameters.stiffness}
              onChange={(e) =>
                handleParameterChange('stiffness', parseFloat(e.target.value))
              }
            />
          </div>
        </div>

        <Button className="w-full mt-6" onClick={onCalculate}>
          Calculate
        </Button>
      </CardContent>
    </Card>
  );
};

export interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface Parameters {
  pipeDiameter: number;
  wallThickness: number;
  mufflerLength: number;
  materialType: string;
  temperature: number;
  pressure: number;

  // New parameters
  density: number;
  viscosity: number;
  grainSize: number;
  vorticity: number;
  porosity: number;
  perforationThickness: number;
  perforationDensity: number;
  velocity: number;
  mechNumber: number;
  stiffness: number;
}


export interface GraphDataPoint {
  frequency: number;
  tl: number;
}

export type ActiveTab = 'dashboard' | 'parameters' | 'results' | 'about';
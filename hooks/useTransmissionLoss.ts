'use client';

import { useState, useCallback } from 'react';
import { Parameters, GraphDataPoint, Message } from '@/types';

export const useTransmissionLoss = () => {
  const [parameters, setParameters] = useState<Parameters>({
    pipeDiameter: 50,
    wallThickness: 2,
    mufflerLength: 300,
    materialType: "steel",
    temperature: 20,
    pressure: 101.3,

    // New defaults
    density: 1.2,                  // e.g., air density (kg/m³)
    viscosity: 0.018,              // e.g., dynamic viscosity (Pa·s)
    grainSize: 0.5,                // mm
    vorticity: 10,                 // 1/s
    porosity: 0.3,                 // fraction
    perforationThickness: 2,       // mm
    perforationDensity: 100,       // holes per square inch
    velocity: 5,                   // m/s
    mechNumber: 0.01,              // Mach number
    stiffness: 1000,               // N/m
  });

  const [graphData, setGraphData] = useState<GraphDataPoint[]>([
    { frequency: 50, tl: 15 },
    { frequency: 100, tl: 22 },
    { frequency: 200, tl: 30 },
    { frequency: 400, tl: 35 },
    { frequency: 800, tl: 28 },
    { frequency: 1600, tl: 20 },
    { frequency: 3200, tl: 15 },
    { frequency: 6400, tl: 10 },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your transmission loss assistant. Enter your parameters and click Calculate to get analysis and recommendations.",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);

  const handleParameterChange = useCallback((name: keyof Parameters, value: any) => {
    setParameters((prev) => ({ ...prev, [name]: value }));
  }, []);

  const simulateRecalculation = useCallback(() => {
    // Simulate new data based on parameters
    const newData = graphData.map((point) => ({
      ...point,
      tl: point.tl + (Math.random() * 5 - 2.5),
    }));
    setGraphData(newData);

    // Add calculation result to chat
    const calculationMessage: Message = {
      id: messages.length + 1,
      text: `Calculation complete! Based on your parameters:
• Pipe Diameter: ${parameters.pipeDiameter}mm
• Wall Thickness: ${parameters.wallThickness}mm
• Muffler Length: ${parameters.mufflerLength}mm
• Material: ${parameters.materialType}
• Temperature: ${parameters.temperature}°C
• Pressure: ${parameters.pressure}kPa
• Density: ${parameters.density} kg/m³
• Viscosity: ${parameters.viscosity} Pa·s
• Grain Size: ${parameters.grainSize} mm
• Vorticity: ${parameters.vorticity} 1/s
• Porosity: ${parameters.porosity}
• Perforation Thickness: ${parameters.perforationThickness} mm
• Perforation Density: ${parameters.perforationDensity} holes/in²
• Velocity: ${parameters.velocity} m/s
• Mach Number: ${parameters.mechNumber}
• Stiffness: ${parameters.stiffness} N/m
Peak Transmission Loss: 35 dB @ 400 Hz
Average TL: 21.9 dB across frequency range.`,
      sender: "bot",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, calculationMessage]);
  }, [graphData, messages.length, parameters]);

  const generateBotResponse = useCallback((userMessage: string): string => {
    if (userMessage.toLowerCase().includes("density")) {
      return `Current density is ${parameters.density}kg/m³. Higher density generally increases transmission loss at mid frequencies.`;
    }
    if (userMessage.toLowerCase().includes("viscosity")) {
      return `Viscosity is ${parameters.viscosity}Pa·s. Lower viscosity can improve high-frequency attenuation.`;
    }
    if (userMessage.toLowerCase().includes("grain")) {
      return `Grain size is ${parameters.grainSize}mm. Smaller grains can shift peak loss to higher frequencies.`;
    }
    if (userMessage.toLowerCase().includes("vorticity")) {
      return `Vorticity is ${parameters.vorticity}1/s. Higher vorticity increases turbulence-related noise.`;
    }
    if (userMessage.toLowerCase().includes("porosity")) {
      return `Porosity is ${parameters.porosity}. Higher porosity can reduce overall transmission loss at low frequencies.`;
    }
    if (userMessage.toLowerCase().includes("perforation thickness")) {
      return `Perforation thickness is ${parameters.perforationThickness}mm. Thicker walls improve low-frequency loss.`;
    }
    if (userMessage.toLowerCase().includes("perforation density")) {
      return `Perforation density is ${parameters.perforationDensity} holes/in². Higher density increases mid-frequency attenuation.`;
    }
    if (userMessage.toLowerCase().includes("velocity")) {
      return `Velocity is ${parameters.velocity}m/s. Higher flow rates may reduce low-frequency loss.`;
    }
    if (userMessage.toLowerCase().includes("mach")) {
      return `Mach number is ${parameters.mechNumber}. Approaching Mach 1 can introduce shock-related noise.`;
    }
    if (userMessage.toLowerCase().includes("stiffness")) {
      return `Stiffness is ${parameters.stiffness}N/m. Higher stiffness increases resonant frequency.`;
    }

    if (userMessage.toLowerCase().includes("optimize") || userMessage.toLowerCase().includes("improve")) {
      return `Based on your current parameters, I recommend:
• ${parameters.mufflerLength < 400 ? "Increase muffler length to 400mm for better low-frequency performance" : "Your muffler length is well optimized"}
• ${parameters.wallThickness < 3 ? "Consider increasing wall thickness to 3mm for better acoustic isolation" : "Wall thickness is adequate"}
• Material ${parameters.materialType === "steel" ? "steel is a good choice" : "consider switching to steel for better performance"}`;
    } else if (userMessage.toLowerCase().includes("material")) {
      return `Your current material is ${parameters.materialType}. Steel typically provides the best transmission loss performance, followed by aluminum and composite materials.`;
    } else if (userMessage.toLowerCase().includes("frequency")) {
      return `Your system shows peak performance around 400Hz with 35dB transmission loss. Consider adding acoustic treatments for better high-frequency performance.`;
    } else {
      return "Based on your parameters, I recommend optimizing the muffler length for better performance at lower frequencies. Would you like specific adjustment suggestions?";
    }
  }, [parameters]);

  return {
    parameters,
    graphData,
    messages,
    setMessages,
    handleParameterChange,
    simulateRecalculation,
    generateBotResponse,
  };
};

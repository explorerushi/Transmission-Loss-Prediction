'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraphDataPoint } from '@/types';

interface GraphVisualizationProps {
  graphData: GraphDataPoint[];
}

export const GraphVisualization: React.FC<GraphVisualizationProps> = ({
  graphData,
}) => {
  // Calculate peak and average TL
  const peakTL = Math.max(...graphData.map(point => point.tl));
  const peakFrequency = graphData.find(point => point.tl === peakTL)?.frequency || 0;
  const averageTL = graphData.reduce((sum, point) => sum + point.tl, 0) / graphData.length;

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Transmission Loss vs Frequency
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={graphData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="frequency" 
                label={{ value: 'Frequency (Hz)', position: 'insideBottom', offset: -5 }} 
              />
              <YAxis 
                label={{ value: 'Transmission Loss (dB)', angle: -90, position: 'insideLeft' }} 
              />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="tl"
                stroke="#3b82f6"
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium">Peak TL</CardTitle>
            </CardHeader>
            <CardContent className="py-2">
              <p className="text-2xl font-bold">{peakTL.toFixed(0)} dB</p>
              <p className="text-xs text-muted-foreground">@ {peakFrequency} Hz</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium">Average TL</CardTitle>
            </CardHeader>
            <CardContent className="py-2">
              <p className="text-2xl font-bold">{averageTL.toFixed(1)} dB</p>
              <p className="text-xs text-muted-foreground">50-6400 Hz</p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
};
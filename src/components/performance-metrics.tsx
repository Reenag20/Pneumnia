'use client';

import { BarChart, LineChart } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart as RechartsLineChart,
} from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';

const rocData = [
  { fpr: 0.0, tpr: 0.0 },
  { fpr: 0.1, tpr: 0.5 },
  { fpr: 0.2, tpr: 0.75 },
  { fpr: 0.3, tpr: 0.85 },
  { fpr: 0.4, tpr: 0.9 },
  { fpr: 0.5, tpr: 0.93 },
  { fpr: 0.6, tpr: 0.95 },
  { fpr: 0.7, tpr: 0.97 },
  { fpr: 0.8, tpr: 0.98 },
  { fpr: 0.9, tpr: 0.99 },
  { fpr: 1.0, tpr: 1.0 },
];

const chartConfig = {
  tpr: {
    label: 'ROC Curve (AUC = 0.92)',
    color: 'hsl(var(--primary))',
  },
  baseline: {
    label: 'Baseline',
    color: 'hsl(var(--muted-foreground))',
  },
} satisfies ChartConfig;

const confusionMatrix = {
  'Predicted Normal': { 'Actual Normal': 1250, 'Actual Pneumonia': 50 },
  'Predicted Pneumonia': { 'Actual Normal': 80, 'Actual Pneumonia': 3520 },
};

export default function PerformanceMetrics() {
  return (
    <section className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Model Performance
        </h2>
        <p className="mt-2 text-lg text-muted-foreground">
          Transparent evaluation of our AI's diagnostic accuracy.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Accuracy</CardTitle>
            <CardDescription>Overall correctness</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">97.3%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Precision</CardTitle>
            <CardDescription>Positive prediction value</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">97.8%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recall</CardTitle>
            <CardDescription>True positive rate</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">98.6%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>F1-Score</CardTitle>
            <CardDescription>Harmonic mean of precision/recall</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">98.2%</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-6 w-6" />
              Confusion Matrix
            </CardTitle>
            <CardDescription>
              Performance breakdown on test data.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead></TableHead>
                  <TableHead className="text-center">Actual Normal</TableHead>
                  <TableHead className="text-center">Actual Pneumonia</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Object.entries(confusionMatrix).map(([predicted, actuals]) => (
                  <TableRow key={predicted}>
                    <TableHead>{predicted}</TableHead>
                    <TableCell className="text-center font-medium">
                      {actuals['Actual Normal']}
                    </TableCell>
                    <TableCell className="text-center font-medium">
                      {actuals['Actual Pneumonia']}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-6 w-6" />
              ROC Curve
            </CardTitle>
            <CardDescription>
              Receiver Operating Characteristic (AUC = 0.92)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <RechartsLineChart data={rocData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="fpr"
                  type="number"
                  label={{ value: 'False Positive Rate', position: 'insideBottom', offset: -5 }}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                />
                <YAxis
                  type="number"
                  label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft', offset: 10 }}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  dataKey="tpr"
                  type="monotone"
                  stroke="var(--color-tpr)"
                  strokeWidth={2}
                  dot={false}
                />
                 <Line
                  dataKey={(d) => d.fpr}
                  type="monotone"
                  stroke="var(--color-baseline)"
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray="5 5"
                />
              </RechartsLineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

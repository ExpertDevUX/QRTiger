
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { LineChart, CartesianGrid, XAxis, YAxis, Tooltip as RechartsTooltip, Legend, Line, ResponsiveContainer } from 'recharts';
import { FileDown, ScanLine, Users, Star, Target } from 'lucide-react';
import { addDays, format } from 'date-fns';
import type { DateRange } from 'react-day-picker';

type QrPerformanceData = {
  id: string;
  name: string;
  scans: number;
  registrations: number;
  conversionRate: number;
};

type TimeSeriesData = {
  date: string;
  scans: number;
  registrations: number;
};

const generateTimeSeriesData = (dateRange: DateRange | undefined): TimeSeriesData[] => {
  const data: TimeSeriesData[] = [];
  if (!dateRange || !dateRange.from) return data;
  
  const start = dateRange.from;
  const end = dateRange.to || dateRange.from;
  let currentDate = new Date(start);

  while (currentDate <= end) {
    data.push({
      date: format(currentDate, 'MMM d'),
      scans: Math.floor(Math.random() * 100) + 10,
      registrations: Math.floor(Math.random() * 40) + 5,
    });
    currentDate = addDays(currentDate, 1);
  }
  return data;
};

const initialQrData: QrPerformanceData[] = [
    { id: 'qr1', name: 'Summer Campaign', scans: 1250, registrations: 340, conversionRate: 27.2 },
    { id: 'qr2', name: 'Website Link', scans: 890, registrations: 120, conversionRate: 13.5 },
    { id: 'qr3', name: 'Event Flyer', scans: 2400, registrations: 850, conversionRate: 35.4 },
    { id: 'qr4', name: 'Product Packaging', scans: 560, registrations: 95, conversionRate: 17.0 },
];

export default function AnalysisReportPage() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: addDays(new Date(), -29),
    to: new Date(),
  });
  const [chartData, setChartData] = useState<TimeSeriesData[]>([]);
  const [performanceData, setPerformanceData] = useState<QrPerformanceData[]>(initialQrData);

  useEffect(() => {
    setChartData(generateTimeSeriesData(dateRange));
  }, [dateRange]);

  const totalScans = performanceData.reduce((sum, item) => sum + item.scans, 0);
  const totalRegistrations = performanceData.reduce((sum, item) => sum + item.registrations, 0);
  const topPerformer = performanceData.reduce((prev, current) => (prev.conversionRate > current.conversionRate) ? prev : current);
  const overallConversion = totalRegistrations / totalScans * 100;

  const chartConfig = {
    scans: { label: 'Scans', color: 'hsl(var(--primary))' },
    registrations: { label: 'Registrations', color: 'hsl(var(--chart-2))' },
  };
  
  const exportToCsv = () => {
    const headers = ['ID', 'Name', 'Scans', 'Registrations', 'Conversion Rate'];
    const rows = performanceData.map(d => [d.id, d.name, d.scans, d.registrations, d.conversionRate]);
    let csvContent = "data:text/csv;charset=utf-8," 
        + headers.join(",") + "\n" 
        + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "qr_performance_report.csv");
    document.body.appendChild(link);
    link.click();
  }

  return (
    <div className="space-y-8">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Analysis Report</h1>
                <p className="text-muted-foreground">An overview of your QR code performance.</p>
            </div>
            <div className="flex items-center gap-2">
                <DateRangePicker date={dateRange} onDateChange={setDateRange} />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                        <FileDown className="mr-2" /> Export
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                    <DropdownMenuItem onClick={exportToCsv}>
                        Export as CSV
                    </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
                    <ScanLine className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalScans.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">in selected period</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalRegistrations.toLocaleString()}</div>
                     <p className="text-xs text-muted-foreground">in selected period</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Overall Conversion</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{overallConversion.toFixed(1)}%</div>
                     <p className="text-xs text-muted-foreground">Scans to Registrations</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Top Performer</CardTitle>
                    <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{topPerformer.name}</div>
                     <p className="text-xs text-muted-foreground">by Conversion Rate ({topPerformer.conversionRate.toFixed(1)}%)</p>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Performance Over Time</CardTitle>
                <CardDescription>Scans and registrations trend for the selected period.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-72 w-full">
                    <ResponsiveContainer>
                        <LineChart data={chartData}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis />
                            <RechartsTooltip content={<ChartTooltipContent indicator="dot" />} />
                            <Legend />
                            <Line dataKey="scans" type="monotone" stroke="var(--color-scans)" strokeWidth={2} dot={false} />
                            <Line dataKey="registrations" type="monotone" stroke="var(--color-registrations)" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Detailed QR Performance</CardTitle>
                <CardDescription>A breakdown of each QR code's performance.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>QR Code Name</TableHead>
                            <TableHead className="text-right">Scans</TableHead>
                            <TableHead className="text-right">Registrations</TableHead>
                            <TableHead className="text-right">Conversion Rate</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {performanceData.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell className="font-medium">{item.name}</TableCell>
                                <TableCell className="text-right">{item.scans.toLocaleString()}</TableCell>
                                <TableCell className="text-right">{item.registrations.toLocaleString()}</TableCell>
                                <TableCell className="text-right">{item.conversionRate.toFixed(1)}%</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}

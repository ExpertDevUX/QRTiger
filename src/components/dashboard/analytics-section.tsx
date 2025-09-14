'use client';

import {
  BarChart,
  FileText,
  Users,
  ScanLine,
  ChevronDown,
  FileSpreadsheet
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { Bar, CartesianGrid, XAxis, YAxis, BarChart as RechartsBarChart } from "recharts";
import React from "react";
import { format } from "date-fns";

type RecentScan = {
  position: number;
  name: string;
  phone: string;
  date: Date;
};

const chartConfig = {
  scans: {
    label: "Scans",
    color: "hsl(var(--primary))",
  },
};

export function AnalyticsSection() {
    const [chartData, setChartData] = React.useState<any[]>([]);
    const [recentScans, setRecentScans] = React.useState<RecentScan[]>([]);

    React.useEffect(() => {
        const scansData = [
            { day: "Mon", scans: Math.floor(Math.random() * 200) + 50 },
            { day: "Tue", scans: Math.floor(Math.random() * 200) + 50 },
            { day: "Wed", scans: Math.floor(Math.random() * 200) + 50 },
            { day: "Thu", scans: Math.floor(Math.random() * 200) + 50 },
            { day: "Fri", scans: Math.floor(Math.random() * 200) + 50 },
            { day: "Sat", scans: Math.floor(Math.random() * 200) + 50 },
            { day: "Sun", scans: Math.floor(Math.random() * 200) + 50 },
        ];
        setChartData(scansData);

        const recentScansData: RecentScan[] = [
            { position: 1, name: "Anh Nguyen", phone: "090...123", date: new Date() },
            { position: 2, name: "Bao Tran", phone: "091...456", date: new Date() },
            { position: 3, name: "Chi Pham", phone: "098...789", date: new Date() },
            { position: 4, name: "Dung Le", phone: "097...321", date: new Date() },
        ];
        setRecentScans(recentScansData);
    }, []);
    
    const totalScans = chartData.reduce((acc, curr) => acc + curr.scans, 0);

  return (
    <div className="space-y-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
                <ScanLine className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{totalScans.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+20.1% from last week</p>
            </CardContent>
            </Card>
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Registrations</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">+2,350</div>
                <p className="text-xs text-muted-foreground">+180.1% from last month</p>
            </CardContent>
            </Card>
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active QR Codes</CardTitle>
                <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">+12</div>
                <p className="text-xs text-muted-foreground">+2 since yesterday</p>
            </CardContent>
            </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Scan Analytics</CardTitle>
                <CardDescription>Overview of QR code scans for the last 7 days.</CardDescription>
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export to Excel
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <FileText className="mr-2 h-4 w-4" />
                    Export PDF
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64 w-full">
            <RechartsBarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="day"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis />
                <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="scans" fill="var(--color-scans)" radius={4} />
            </RechartsBarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent Registrations</CardTitle>
          <CardDescription>A list of the most recent user registrations via QR scans.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Position</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Phone Number</TableHead>
                <TableHead className="text-right">Date Registered</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentScans.map((scan) => (
                <TableRow key={scan.position}>
                  <TableCell>{scan.position}</TableCell>
                  <TableCell className="font-medium">{scan.name}</TableCell>
                  <TableCell>{scan.phone}</TableCell>
                  <TableCell className="text-right">{format(scan.date, "HH:mm dd/MM/yyyy")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  bookings: {
    label: "Bookings",
    color: "var(--color-primary)",
  },
} satisfies ChartConfig;

export function AdminChart({
  bookings,
}: {
  bookings: { createdAt: string }[];
}) {
  const chartData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));
    const month = date.getMonth();
    const year = date.getFullYear();
    return {
      month: new Intl.DateTimeFormat(undefined, { month: "long" }).format(date),
      bookings: bookings.filter((booking) => {
        const createdAt = new Date(booking.createdAt);
        return (
          createdAt.getMonth() === month && createdAt.getFullYear() === year
        );
      }).length,
    };
  });
  const totalInPeriod = chartData.reduce(
    (total, item) => total + item.bookings,
    0,
  );

  return (
    <Card className="border-line h-full w-full border bg-panel">
      <CardHeader>
        <CardTitle>Bookings by month</CardTitle>
        <CardDescription>
          Booking records created during the last six months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="h-[220px] w-full aspect-auto"
        >
          <AreaChart
            accessibilityLayer
            data={chartData}
            height={200}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid horizontal={false} vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="bookings"
              type="natural"
              fill="var(--color-bookings)"
              fillOpacity={0.4}
              stroke="var(--color-bookings)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>

      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              {totalInPeriod.toLocaleString()} bookings in this period
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

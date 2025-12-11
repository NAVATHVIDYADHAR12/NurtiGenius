'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  RadialBar,
  RadialBarChart,
  PolarAngleAxis,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { PlusIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const TARGET_CALORIES = 2500;

export function CalorieTrackerCard() {
  const [calories, setCalories] = useState(1350);

  const percentage = Math.round((calories / TARGET_CALORIES) * 100);

  const data = [
    {
      name: 'Calories',
      value: calories,
      fill: 'hsl(var(--primary))',
    },
  ];

  const addCalories = (amount: number) => {
    setCalories((prev) => Math.min(prev + amount, TARGET_CALORIES));
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Daily Calorie Tracker</CardTitle>
        <CardDescription>
          Your progress towards your {TARGET_CALORIES} kcal goal.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="70%"
              outerRadius="100%"
              barSize={20}
              data={data}
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, TARGET_CALORIES]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                background={{ fill: 'hsl(var(--muted))' }}
                dataKey="value"
                cornerRadius={10}
                angleAxisId={0}
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-foreground text-4xl font-bold"
              >
                {percentage}%
              </text>
              <text
                x="50%"
                y="65%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-muted-foreground text-sm"
              >
                {calories} kcal
              </text>
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-2">
         <p className="text-center text-sm text-muted-foreground">
            Log a meal to update your progress.
          </p>
        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" onClick={() => addCalories(150)}>
            <PlusIcon className="mr-2 h-4 w-4" /> Snack
          </Button>
          <Button variant="outline" onClick={() => addCalories(400)}>
            <PlusIcon className="mr-2 h-4 w-4" /> Meal
          </Button>
          <Button variant="outline" onClick={() => addCalories(700)}>
            <PlusIcon className="mr-2 h-4 w-4" /> Large Meal
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

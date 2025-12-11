'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateDietPlan } from '@/ai/flows/generate-diet-plan';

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
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Sparkles, Scale, NotebookPen, HeartPulse, BrainCircuit } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const bmiFormSchema = z.object({
  weight: z.coerce.number().positive('Weight must be positive.'),
  height: z.coerce.number().positive('Height must be positive.'),
});

type BmiFormValues = z.infer<typeof bmiFormSchema>;

type DietGoal = 'weight loss' | 'weight gain' | 'maintenance' | 'muscle gain' | 'good skin' | 'good gut' | 'sleep quality';

const dietPlanFormSchema = z.object({
  weight: z.coerce.number().positive(),
  height: z.coerce.number().positive(),
  dietGoal: z.enum(['weight loss', 'weight gain', 'maintenance', 'muscle gain', 'good skin', 'good gut', 'sleep quality']),
});

type DietPlanFormValues = z.infer<typeof dietPlanFormSchema>;
type DietPlan = {
  plan: {
    day: number;
    meals: {
        meal: string;
        recipe: string;
    }[];
  }[];
};


export function HealthPlanner() {
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState<string | null>(null);
  const [suggestedGoal, setSuggestedGoal] = useState<DietGoal | null>(null);

  const [dietPlan, setDietPlan] = useState<DietPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bmiForm = useForm<BmiFormValues>({
    resolver: zodResolver(bmiFormSchema),
  });

  const dietPlanForm = useForm<DietPlanFormValues>({
    resolver: zodResolver(dietPlanFormSchema),
  });

  function onBmiSubmit(values: BmiFormValues) {
    const heightInMeters = values.height / 100;
    const calculatedBmi = values.weight / (heightInMeters * heightInMeters);
    setBmi(calculatedBmi);

    let category = '';
    let goal: DietGoal = 'maintenance';
    if (calculatedBmi < 18.5) {
      category = 'Underweight';
      goal = 'weight gain';
    } else if (calculatedBmi >= 18.5 && calculatedBmi < 25) {
      category = 'Normal weight';
      goal = 'maintenance';
    } else if (calculatedBmi >= 25 && calculatedBmi < 30) {
      category = 'Overweight';
      goal = 'weight loss';
    } else {
      category = 'Obese';
      goal = 'weight loss';
    }
    setBmiCategory(category);
    setSuggestedGoal(goal);
    dietPlanForm.reset({
        weight: values.weight,
        height: values.height,
        dietGoal: goal
    });
  }

  async function onDietPlanSubmit(values: DietPlanFormValues) {
    setIsLoading(true);
    setError(null);
    setDietPlan(null);

    try {
      const result = await generateDietPlan(values);
      if (result && result.plan) {
        setDietPlan(result);
      } else {
        setError('Could not generate a diet plan. The AI returned an unexpected result.');
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating the diet plan. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Scale /> BMI Calculator</CardTitle>
            <CardDescription>
              Calculate your Body Mass Index (BMI) to understand your weight status.
            </CardDescription>
          </CardHeader>
          <Form {...bmiForm}>
            <form onSubmit={bmiForm.handleSubmit(onBmiSubmit)}>
              <CardContent className="space-y-4">
                <FormField
                  control={bmiForm.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 70" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={bmiForm.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (cm)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 175" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit">
                  <Scale className="mr-2" />
                  Calculate BMI
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        {bmi && bmiCategory && (
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><HeartPulse/> Your BMI Result</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-center">
                    <p className="text-5xl font-bold text-primary">{bmi.toFixed(1)}</p>
                    <p className="text-xl font-semibold">{bmiCategory}</p>
                    <p className="text-muted-foreground">A healthy BMI range is 18.5 to 24.9.</p>
                </CardContent>
             </Card>
        )}

        {suggestedGoal && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BrainCircuit /> AI Diet Planner</CardTitle>
            <CardDescription>
              Based on your BMI, we suggest focusing on <span className="font-semibold text-primary">{suggestedGoal}</span>. You can adjust this goal below.
            </CardDescription>
          </CardHeader>
          <Form {...dietPlanForm}>
            <form onSubmit={dietPlanForm.handleSubmit(onDietPlanSubmit)}>
              <CardContent>
                 <FormField
                    control={dietPlanForm.control}
                    name="dietGoal"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Select Your Primary Goal</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a diet goal" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="weight loss">Weight Loss</SelectItem>
                                <SelectItem value="weight gain">Weight Gain</SelectItem>
                                <SelectItem value="maintenance">Weight Maintenance</SelectItem>
                                <SelectItem value="muscle gain">Muscle Gain</SelectItem>
                                <SelectItem value="good skin">Improve Skin Health</SelectItem>
                                <SelectItem value="good gut">Improve Gut Health</SelectItem>
                                <SelectItem value="sleep quality">Improve Sleep Quality</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormDescription>
                            Our AI will create a 7-day plan tailored to this goal.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                    Generate My Diet Plan
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        )}
      </div>

      <div className="space-y-4">
        {isLoading && (
            <Card>
                <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="mt-4 font-semibold">Crafting your personalized diet plan...</p>
                    <p className="text-sm text-muted-foreground">This may take a moment.</p>
                </CardContent>
            </Card>
        )}
        {error && <Card className="bg-destructive/10"><CardContent className="p-6 text-destructive-foreground">{error}</CardContent></Card>}

        {dietPlan && (
          <>
            <h2 className="font-headline text-2xl font-bold flex items-center gap-2"><NotebookPen /> Your 7-Day Diet Plan</h2>
             <Accordion type="single" collapsible className="w-full" defaultValue="day-1">
              {dietPlan.plan.map((dayPlan) => (
                <AccordionItem key={dayPlan.day} value={`day-${dayPlan.day}`}>
                  <AccordionTrigger className="text-lg font-semibold">Day {dayPlan.day}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                        {dayPlan.meals.map((meal) => (
                             <Card key={meal.meal}>
                                <CardHeader>
                                    <CardTitle className="text-md">{meal.meal}</CardTitle>
                                </CardHeader>
                                <CardContent className="whitespace-pre-wrap font-body text-sm leading-relaxed">
                                    {meal.recipe}
                                </CardContent>
                             </Card>
                        ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </>
        )}

        {!isLoading && !dietPlan && !error && (
            <Card className="border-dashed lg:sticky lg:top-8">
                <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                    <NotebookPen className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 font-semibold">Your diet plan will appear here</p>
                    <p className="text-sm text-muted-foreground">Calculate your BMI and select a goal to get started.</p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}

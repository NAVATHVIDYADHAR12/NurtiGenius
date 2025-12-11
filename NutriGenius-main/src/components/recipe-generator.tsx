'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { tailorRecipesToWeightGoals, type TailorRecipesToWeightGoalsOutput } from '@/ai/flows/tailor-recipes-to-weight-goals';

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
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ChefHat, Flame, Leaf, Loader2, Sparkles, Utensils } from 'lucide-react';
import { Separator } from './ui/separator';

const formSchema = z.object({
  ingredients: z.string().min(10, {
    message: 'Please enter at least a few ingredients.',
  }),
  weightGoal: z.enum(['weight gain', 'weight loss', 'maintenance'], {
    required_error: 'You need to select a weight management goal.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function RecipeGenerator() {
  const [recipe, setRecipe] = useState<TailorRecipesToWeightGoalsOutput['recipe'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: '',
      weightGoal: 'maintenance',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const result = await tailorRecipesToWeightGoals(values);
      if (result && result.recipe) {
        setRecipe(result.recipe);
      } else {
        setError('Could not generate a recipe. The AI returned an unexpected result.');
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating the recipe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>AI Recipe Generator</CardTitle>
          <CardDescription>
            Enter your ingredients and let our AI chef create a delicious recipe for you.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="ingredients"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Available Ingredients</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., chicken breast, broccoli, olive oil, garlic, lemon"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Separate ingredients with commas.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weightGoal"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Weight Management Goal</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="weight loss" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Weight Loss
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="weight gain" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Weight Gain
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="maintenance" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Maintenance
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate Recipe
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="space-y-4">
        {isLoading && (
            <Card>
                <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="mt-4 font-semibold">Our AI chef is thinking...</p>
                    <p className="text-sm text-muted-foreground">Please wait a moment.</p>
                </CardContent>
            </Card>
        )}
        {error && <Card className="bg-destructive/10"><CardContent className="p-6 text-destructive-foreground">{error}</CardContent></Card>}
        
        {recipe && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ChefHat /> {recipe.title}
                </CardTitle>
                <CardDescription>{recipe.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold flex items-center gap-2 mb-2"><Utensils className="h-5 w-5 text-primary" /> Ingredients</h3>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {recipe.ingredients.map((item, index) => (
                        <li key={index}>
                            <span className="text-foreground">{item.quantity} {item.unit}</span>
                            {' '}
                            {item.name}
                        </li>
                    ))}
                  </ul>
                </div>
                <Separator />
                 <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2"><Sparkles className="h-5 w-5 text-accent" /> Instructions</h3>
                    <ol className="list-decimal list-inside space-y-3">
                        {recipe.instructions.map((step, index) => (
                            <li key={index} className="leading-relaxed">{step}</li>
                        ))}
                    </ol>
                 </div>
                 <Separator />
                 <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2"><Leaf className="h-5 w-5 text-primary" /> Nutritional Information</h3>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Calories</span>
                            <span className="font-medium">{recipe.nutrition.calories} kcal</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Protein</span>
                            <span className="font-medium">{recipe.nutrition.protein} g</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Carbohydrates</span>
                            <span className="font-medium">{recipe.nutrition.carbs} g</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Fat</span>
                            <span className="font-medium">{recipe.nutrition.fat} g</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Calcium</span>
                            <span className="font-medium">{recipe.nutrition.calcium} mg</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Vitamin A</span>
                            <span className="font-medium">{recipe.nutrition.vitaminA} mcg</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Vitamin C</span>
                            <span className="font-medium">{recipe.nutrition.vitaminC} mg</span>
                        </div>
                    </div>
                 </div>

              </CardContent>
            </Card>
        )}

        {!isLoading && !recipe && !error && (
            <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                    <ChefHat className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 font-semibold">Your recipe will appear here</p>
                    <p className="text-sm text-muted-foreground">Fill out the form to get started.</p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}

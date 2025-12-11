import { CalorieTrackerCard } from "@/components/calorie-tracker-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, ChefHat, NotebookPen, Search, Sparkles } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-2xl font-bold">Welcome Back!</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <CalorieTrackerCard />
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-accent" />
              AI Recipe Generator
            </CardTitle>
            <CardDescription>
              Have ingredients but no ideas? Let our AI chef inspire you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Simply enter the ingredients you have on hand, and we'll generate a custom recipe for you. You can even tailor it to your weight management goals.
            </p>
          </CardContent>
          <CardContent>
            <Button asChild>
              <Link href="/dashboard/recipe-generator">
                <ChefHat className="mr-2 h-4 w-4" />
                Generate a Recipe
              </Link>
            </Button>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <NotebookPen className="h-6 w-6 text-primary" />
                        Health & Diet Planner
                    </CardTitle>
                    <CardDescription>Get a personalized diet plan from our AI.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button asChild variant="secondary">
                        <Link href="/dashboard/health-planner">
                            <NotebookPen className="mr-2 h-4 w-4" />
                            Plan My Diet
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Search className="h-6 w-6 text-primary" />
                        Nutrition Search
                    </CardTitle>
                    <CardDescription>Look up nutritional info for common foods.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button asChild variant="secondary">
                        <Link href="/dashboard/nutrition-search">
                            <Search className="mr-2 h-4 w-4" />
                            Search Foods
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="h-6 w-6 text-primary" />
                        Nutrition Reminders
                    </CardTitle>
                    <CardDescription>Stay on track with custom meal reminders.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button asChild variant="secondary">
                        <Link href="/dashboard/reminders">
                            <Bell className="mr-2 h-4 w-4" />
                            Set Reminders
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
       <footer className="mt-auto text-center text-sm text-muted-foreground">
          <p>This project is developed entirely with original logic, UI, and coding structure using Firebase Studio and Vibe tooling. No part of the project’s codebase or design is copied or plagiarized.</p>
        </footer>
    </main>
  );
}

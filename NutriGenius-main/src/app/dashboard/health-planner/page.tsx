import { HealthPlanner } from '@/components/health-planner';

export default function HealthPlannerPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-2xl font-bold">Health & Diet Planner</h1>
      </div>
      <p className="text-muted-foreground">
        Calculate your BMI and get a personalized diet plan to achieve your health goals.
      </p>
      <HealthPlanner />
    </main>
  );
}

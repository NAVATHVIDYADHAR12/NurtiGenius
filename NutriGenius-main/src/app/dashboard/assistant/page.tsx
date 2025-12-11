import { NutritionAssistant } from '@/components/nutrition-assistant';

export default function AssistantPage() {
  return (
    <main className="flex flex-1 flex-col p-4 md:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-2xl font-bold">AI Nutrition Assistant</h1>
      </div>
      <p className="text-muted-foreground">
        Chat with our AI to track your nutrition and get personalized advice.
      </p>
      <div className="mt-4 flex-1">
        <NutritionAssistant />
      </div>
    </main>
  );
}

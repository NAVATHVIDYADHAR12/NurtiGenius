import { NutritionSearch } from '@/components/nutrition-search';

export default function NutritionSearchPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-2xl font-bold">Nutrition Search</h1>
      </div>
      <p className="text-muted-foreground">
        Find nutritional information for common foods in our database.
      </p>
      <NutritionSearch />
    </main>
  );
}

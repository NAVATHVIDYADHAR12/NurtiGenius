import { RecipeGenerator } from '@/components/recipe-generator';

export default function RecipeGeneratorPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-2xl font-bold">Recipe Generator</h1>
      </div>
      <RecipeGenerator />
    </main>
  );
}

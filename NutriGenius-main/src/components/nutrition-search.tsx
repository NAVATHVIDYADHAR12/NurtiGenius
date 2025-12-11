'use client';

import { useState } from 'react';
import { nutritionDatabase } from '@/lib/data';
import type { NutritionInfo } from '@/lib/types';
import { Input } from './ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Card, CardContent } from './ui/card';
import { Search } from 'lucide-react';

export function NutritionSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState<NutritionInfo[]>(nutritionDatabase);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);

    if (term.trim() === '') {
      setFilteredData(nutritionDatabase);
      return;
    }

    const lowercasedTerm = term.toLowerCase();
    const results = nutritionDatabase.filter((item) =>
      item.food.toLowerCase().includes(lowercasedTerm)
    );
    setFilteredData(results);
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search for a food..."
          value={searchTerm}
          onChange={handleSearch}
          className="w-full max-w-lg pl-10"
        />
      </div>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Food</TableHead>
                <TableHead>Serving Size</TableHead>
                <TableHead className="text-right">Calories</TableHead>
                <TableHead className="text-right">Protein (g)</TableHead>
                <TableHead className="text-right">Carbs (g)</TableHead>
                <TableHead className="text-right">Fat (g)</TableHead>
                <TableHead className="text-right">Calcium (mg)</TableHead>
                <TableHead className="text-right">Vit. A (mcg)</TableHead>
                <TableHead className="text-right">Vit. C (mg)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <TableRow key={item.food}>
                    <TableCell className="font-medium">{item.food}</TableCell>
                    <TableCell>{item.serving_size}</TableCell>
                    <TableCell className="text-right">{item.calories}</TableCell>
                    <TableCell className="text-right">{item.protein}</TableCell>
                    <TableCell className="text-right">{item.carbs}</TableCell>
                    <TableCell className="text-right">{item.fat}</TableCell>
                    <TableCell className="text-right">{item.calcium_mg}</TableCell>
                    <TableCell className="text-right">{item.vitamin_a_mcg}</TableCell>
                    <TableCell className="text-right">{item.vitamin_c_mg}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} className="h-24 text-center">
                    No results found for "{searchTerm}".
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

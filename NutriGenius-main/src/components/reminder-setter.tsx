'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Bell, BellRing, Clock } from 'lucide-react';

const formSchema = z.object({
  time: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'Please enter a valid time in HH:MM format.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function ReminderSetter() {
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      time: '12:00',
    },
  });

  function onSubmit(values: FormValues) {
    const [hours, minutes] = values.time.split(':').map(Number);
    const now = new Date();
    const reminderTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0, 0);
    
    let timeDiff = reminderTime.getTime() - now.getTime();
    if (timeDiff < 0) {
      // If time is in the past, set it for tomorrow
      reminderTime.setDate(reminderTime.getDate() + 1);
      timeDiff = reminderTime.getTime() - now.getTime();
    }
    
    toast({
      title: 'Reminder Set!',
      description: `We'll remind you to log your meal at ${values.time}.`,
    });

    setTimeout(() => {
      toast({
        title: '🍎 Nutrition Reminder!',
        description: "It's time to log your meal and stay on track with your goals.",
        action: <Button variant="secondary" size="sm">Log Meal</Button>
      });
    }, timeDiff);
  }

  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Set a Meal Reminder</CardTitle>
        <CardDescription>
          We'll send you a friendly notification to log your meal.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reminder Time</FormLabel>
                  <div className="relative">
                     <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <FormControl>
                        <Input type="time" {...field} className="pl-10" />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit">
              <Bell className="mr-2 h-4 w-4" />
              Set Reminder
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

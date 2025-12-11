import { ReminderSetter } from "@/components/reminder-setter";

export default function RemindersPage() {
    return (
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <div className="flex items-center">
                <h1 className="font-headline text-2xl font-bold">Nutrition Reminders</h1>
            </div>
             <p className="text-muted-foreground max-w-2xl">
                Set a time to receive a notification to log your meal. This helps you stay consistent with your tracking and achieve your health goals.
                (Note: Reminders only work while the app is open in your browser).
            </p>
            <ReminderSetter />
        </main>
    )
}

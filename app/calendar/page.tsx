"use client"

import { Plus, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar" // shadcn/ui Calendar
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const upcomingEvents = [
  {
    time: "10:00 AM - 11:00 AM",
    title: "Interview: Maya Patel (Product Designer)",
    type: "Interview",
    attendees: ["AV", "JD"],
  },
  { time: "02:00 PM - 02:30 PM", title: "Follow-up: Kenji Tanaka (Frontend)", type: "Follow-up", attendees: ["AV"] },
  { time: "04:30 PM - 05:00 PM", title: "Team Sync: Hiring Strategy", type: "Meeting", attendees: ["AV", "SM", "LK"] },
]

export default function CalendarPage() {
  // For shadcn/ui Calendar, we need a state if we want it to be interactive.
  // For a static display, we can pass a fixed date or undefined.
  // const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <main className="flex-1 p-6 lg:p-8">
      <header className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Calendar</h2>
          <p className="mt-1 text-muted-foreground">Manage your interviews and hiring events.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Schedule Event
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>June 2024</CardTitle> {/* This should be dynamic */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="hidden sm:flex">
                Today
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 sm:p-2 md:p-4">
            <Calendar
              mode="single"
              // selected={date} // Uncomment if using state for selection
              // onSelect={setDate} // Uncomment if using state for selection
              className="rounded-md border p-0 [&_td]:w-14 [&_th]:w-14 sm:[&_td]:p-1 sm:[&_th]:p-2"
              classNames={{
                day_selected:
                  "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                day_today: "bg-accent text-accent-foreground",
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Today</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length > 0 ? (
              <ul className="space-y-4">
                {upcomingEvents.map((event) => (
                  <li key={event.title} className="flex flex-col rounded-lg border p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">{event.title}</p>
                      <Badge
                        variant={event.type === "Interview" ? "default" : "secondary"}
                        className={event.type === "Interview" ? "bg-blue-500 hover:bg-blue-600" : ""}
                      >
                        {event.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{event.time}</p>
                    <div className="mt-2 flex items-center space-x-1">
                      <span className="text-xs text-muted-foreground">Attendees:</span>
                      {event.attendees.map((att) => (
                        <Avatar key={att} className="h-5 w-5">
                          <AvatarImage src={`/placeholder.svg?height=20&width=20&query=${att}-avatar`} />
                          <AvatarFallback className="text-xs">{att}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No upcoming events for today.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

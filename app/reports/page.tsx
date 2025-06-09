import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { BarChart, PieChart, LineChart, Users, Clock, Target, Briefcase } from "lucide-react"

const reportCards = [
  {
    title: "Hiring Pipeline Overview",
    description: "Status of candidates across all stages.",
    icon: BarChart,
    data: "View Chart",
  },
  {
    title: "Time to Fill",
    description: "Average time taken to fill open positions.",
    icon: Clock,
    data: "Avg. 32 days",
  },
  {
    title: "Candidate Source Effectiveness",
    description: "Which sources bring the best candidates.",
    icon: Users,
    data: "LinkedIn: 45%",
  },
  {
    title: "Offer Acceptance Rate",
    description: "Percentage of offers accepted by candidates.",
    icon: Target,
    data: "85%",
  },
  {
    title: "Diversity & Inclusion Metrics",
    description: "Demographics of your candidate pool.",
    icon: PieChart,
    data: "View Report",
  },
  {
    title: "Department Hiring Performance",
    description: "Hiring speed and success by department.",
    icon: Briefcase,
    data: "Engineering: +10%",
  },
]

export default function ReportsPage() {
  return (
    <main className="flex-1 p-6 lg:p-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Reports</h2>
        <p className="mt-1 text-muted-foreground">Analyze your hiring data and gain insights.</p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reportCards.map((report) => (
          <Card key={report.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-medium">{report.title}</CardTitle>
              <report.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground mb-2">{report.description}</p>
              <div className="text-2xl font-bold">{report.data}</div>
              {report.title.includes("Overview") || report.title.includes("Metrics") ? (
                <p className="text-xs text-muted-foreground pt-1">Detailed breakdown available</p>
              ) : (
                <p className="text-xs text-muted-foreground pt-1">+2% from last month</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Recruitment Funnel</CardTitle>
          <CardDescription>Visualize candidate progression through hiring stages.</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center bg-muted/50 rounded-md">
          <div className="text-center text-muted-foreground">
            <LineChart className="mx-auto h-12 w-12 mb-2" />
            <p>Recruitment Funnel Chart Placeholder</p>
            <p className="text-xs">
              (e.g., Applied {">"} Screened {">"} Interviewed {">"} Offered {">"} Hired)
            </p>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}

import {
  Briefcase,
  Users,
  Calendar,
  Download,
  Plus,
  Target,
  ArrowUp,
  MoreHorizontal,
  UserPlus,
  FileText,
  MessageSquare,
  UserX,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  return (
    <main className="flex-1 p-6 lg:p-8">
      <header className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="mt-1 text-muted-foreground">Welcome back, Ana! Here's your hiring overview.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Job
          </Button>
        </div>
      </header>

      <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Open Positions</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">14</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">New Candidates</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">112</div>
            <p className="text-xs text-muted-foreground">30 awaiting review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Interviews Today</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">2 completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">78%</div>
            <p className="flex items-center text-xs font-semibold text-green-600">
              <ArrowUp className="mr-1 h-3 w-3" /> 5% increase
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Priority Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Liam Reese", role: "Senior Product Designer", match: 92, avatar: "LR" },
                { name: "Chloe Jones", role: "Lead Frontend Engineer", match: 88, avatar: "CJ" },
                { name: "Marcus Singh", role: "Data Scientist", match: 85, avatar: "MS" },
              ].map((candidate) => (
                <div
                  key={candidate.name}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage
                        src={`/placeholder.svg?height=48&width=48&query=${candidate.avatar}-candidate`}
                        alt={candidate.name}
                      />
                      <AvatarFallback>{candidate.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{candidate.name}</p>
                      <p className="text-sm text-muted-foreground">{candidate.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-800"
                    >{`${candidate.match}% Match`}</Badge>
                    <Button variant="ghost" size="icon" className="text-muted-foreground">
                      <MoreHorizontal className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity Feed</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-6">
              <li className="flex gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
                  <UserPlus className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-semibold">John Doe</span> applied for Senior Developer.
                  </p>
                  <p className="text-xs text-muted-foreground">10 min ago</p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                  <FileText className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm">
                    New job <span className="font-semibold">"UX/UI Designer"</span> was created.
                  </p>
                  <p className="text-xs text-muted-foreground">45 min ago</p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-yellow-100">
                  <MessageSquare className="text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm">
                    Interview scheduled with <span className="font-semibold">Sara Khan</span>.
                  </p>
                  <p className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-100">
                  <UserX className="text-red-600" />
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-semibold">Mike Ross</span> was rejected for Marketing Lead.
                  </p>
                  <p className="text-xs text-muted-foreground">3 hours ago</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

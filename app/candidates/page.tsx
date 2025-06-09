import { cn } from "@/lib/utils"
import { Plus, Search, Filter, MoreVertical, Eye, Edit, MessageCircle, UserCheck, UserX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

const candidates = [
  {
    id: "CAN001",
    name: "Elena Rodriguez",
    avatar: "ER",
    job: "Senior Frontend Engineer",
    stage: "Interview",
    match: 92,
    applied: "2024-05-20",
  },
  {
    id: "CAN002",
    name: "David Kim",
    avatar: "DK",
    job: "Product Designer",
    stage: "Screening",
    match: 85,
    applied: "2024-05-18",
  },
  {
    id: "CAN003",
    name: "Aisha Khan",
    avatar: "AK",
    job: "Marketing Manager",
    stage: "Offer",
    match: 78,
    applied: "2024-04-25",
  },
  {
    id: "CAN004",
    name: "Ben Carter",
    avatar: "BC",
    job: "Data Scientist",
    stage: "Hired",
    match: 95,
    applied: "2024-05-28",
  },
  {
    id: "CAN005",
    name: "Olivia Chen",
    avatar: "OC",
    job: "HR Business Partner",
    stage: "Rejected",
    match: 60,
    applied: "2024-05-05",
  },
]

const stageColors: { [key: string]: string } = {
  Screening: "bg-blue-100 text-blue-800",
  Interview: "bg-purple-100 text-purple-800",
  Offer: "bg-yellow-100 text-yellow-800",
  Hired: "bg-green-100 text-green-800",
  Rejected: "bg-red-100 text-red-800",
}

export default function CandidatesPage() {
  return (
    <main className="flex-1 p-6 lg:p-8">
      <header className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Candidates</h2>
          <p className="mt-1 text-muted-foreground">Manage all candidates in your pipeline.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Candidate
        </Button>
      </header>

      <Card>
        <CardHeader>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-2">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search candidates..." className="max-w-xs" />
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue="all-jobs">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Applied For" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-jobs">All Jobs</SelectItem>
                  <SelectItem value="frontend-engineer">Senior Frontend Engineer</SelectItem>
                  <SelectItem value="product-designer">Product Designer</SelectItem>
                  {/* Add more job options */}
                </SelectContent>
              </Select>
              <Select defaultValue="all-stages">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-stages">All Stages</SelectItem>
                  <SelectItem value="screening">Screening</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                  <SelectItem value="offer">Offer</SelectItem>
                  <SelectItem value="hired">Hired</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Applied For</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead className="text-center">Match %</TableHead>
                <TableHead>Applied Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {candidates.map((candidate) => (
                <TableRow key={candidate.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage
                          src={`/placeholder.svg?height=36&width=36&query=${candidate.avatar}-candidate`}
                          alt={candidate.name}
                        />
                        <AvatarFallback>{candidate.avatar}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{candidate.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{candidate.job}</TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={cn("font-semibold", stageColors[candidate.stage] || "bg-gray-100 text-gray-800")}
                    >
                      {candidate.stage}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={candidate.match > 80 ? "default" : "secondary"}
                      className={candidate.match > 80 ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}
                    >
                      {candidate.match}%
                    </Badge>
                  </TableCell>
                  <TableCell>{candidate.applied}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" /> View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" /> Edit Application
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <MessageCircle className="mr-2 h-4 w-4" /> Send Message
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <UserCheck className="mr-2 h-4 w-4" /> Advance Stage
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <UserX className="mr-2 h-4 w-4" /> Reject
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  )
}

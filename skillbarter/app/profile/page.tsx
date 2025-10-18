"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Award, BookOpen, Briefcase, Calendar, Edit, Mail, MapPin, Star, TrendingUp, Users } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/translations"

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const { language } = useLanguage()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!user) return null

  const skills = [
    { name: "Web Development", level: "Expert", points: 450 },
    { name: "UI/UX Design", level: "Advanced", points: 320 },
    { name: "Digital Marketing", level: "Intermediate", points: 180 },
    { name: "Content Writing", level: "Advanced", points: 300 },
  ]

  const courses = [
    { title: "Advanced React Patterns", progress: 85, instructor: "Sarah Johnson" },
    { title: "UI/UX Design Masterclass", progress: 100, instructor: "Mike Chen" },
    { title: "Digital Marketing Strategy", progress: 60, instructor: "Emma Davis" },
  ]

  const certifications = [
    { name: "React Developer Certification", date: "2024-01-15", issuer: "SkillBarter" },
    { name: "UI/UX Design Professional", date: "2023-11-20", issuer: "SkillBarter" },
    { name: "Digital Marketing Specialist", date: "2023-09-10", issuer: "SkillBarter" },
  ]

  const activities = [
    { type: "course", text: 'Completed "Advanced React Patterns"', date: "2 days ago" },
    { type: "exchange", text: "Exchanged Web Development for Graphic Design", date: "5 days ago" },
    { type: "certification", text: "Earned React Developer Certification", date: "1 week ago" },
    { type: "freelance", text: "Completed freelance project", date: "2 weeks ago" },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container max-w-6xl">
          {/* Profile Header */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex flex-col gap-6 md:flex-row md:items-center">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <h1 className="text-3xl font-bold">{user.name}</h1>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="h-4 w-4" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        Tashkent, Uzbekistan
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Joined January 2024
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Web Developer</Badge>
                      <Badge variant="secondary">UI/UX Designer</Badge>
                      <Badge variant="secondary">Mentor</Badge>
                    </div>
                  </div>
                </div>
                <Button className="gap-2">
                  <Edit className="h-4 w-4" />
                  {getTranslation(language, "editProfile")}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="mb-8 grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user.skillPoints}</p>
                  <p className="text-sm text-muted-foreground">{getTranslation(language, "skillPoints")}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user.coursesCompleted}</p>
                  <p className="text-sm text-muted-foreground">{getTranslation(language, "coursesCompleted")}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10">
                  <Award className="h-6 w-6 text-chart-3" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user.certificationsEarned}</p>
                  <p className="text-sm text-muted-foreground">{getTranslation(language, "certificationsEarned")}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-4/10">
                  <Users className="h-6 w-6 text-chart-4" />
                </div>
                <div>
                  <p className="text-2xl font-bold">24</p>
                  <p className="text-sm text-muted-foreground">Connections</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs Section */}
          <Tabs defaultValue="skills" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="skills">{getTranslation(language, "mySkills")}</TabsTrigger>
              <TabsTrigger value="courses">{getTranslation(language, "myCourses")}</TabsTrigger>
              <TabsTrigger value="certifications">{getTranslation(language, "myCertifications")}</TabsTrigger>
              <TabsTrigger value="activity">{getTranslation(language, "recentActivity")}</TabsTrigger>
            </TabsList>

            <TabsContent value="skills" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{getTranslation(language, "mySkills")}</h2>
                <Button variant="outline" className="gap-2 bg-transparent">
                  {getTranslation(language, "addSkill")}
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {skills.map((skill, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h3 className="font-semibold">{skill.name}</h3>
                          <p className="text-sm text-muted-foreground">{skill.level}</p>
                        </div>
                        <Badge variant="secondary">{skill.points} SP</Badge>
                      </div>
                      <div className="mt-4">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < (skill.level === "Expert" ? 5 : skill.level === "Advanced" ? 4 : 3)
                                  ? "fill-accent text-accent"
                                  : "text-muted"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="courses" className="space-y-4">
              <h2 className="text-2xl font-bold">{getTranslation(language, "myCourses")}</h2>
              <div className="space-y-4">
                {courses.map((course, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h3 className="font-semibold">{course.title}</h3>
                          <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                        </div>
                        <Badge variant={course.progress === 100 ? "default" : "secondary"}>{course.progress}%</Badge>
                      </div>
                      <div className="mt-4">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div className="h-full bg-primary transition-all" style={{ width: `${course.progress}%` }} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="certifications" className="space-y-4">
              <h2 className="text-2xl font-bold">{getTranslation(language, "myCertifications")}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {certifications.map((cert, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <Award className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <h3 className="font-semibold">{cert.name}</h3>
                          <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                          <p className="text-xs text-muted-foreground">
                            Issued: {new Date(cert.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="activity" className="space-y-4">
              <h2 className="text-2xl font-bold">{getTranslation(language, "recentActivity")}</h2>
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <Card key={index}>
                    <CardContent className="flex items-center gap-4 pt-6">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                        {activity.type === "course" && <BookOpen className="h-5 w-5" />}
                        {activity.type === "exchange" && <Users className="h-5 w-5" />}
                        {activity.type === "certification" && <Award className="h-5 w-5" />}
                        {activity.type === "freelance" && <Briefcase className="h-5 w-5" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.text}</p>
                        <p className="text-sm text-muted-foreground">{activity.date}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}

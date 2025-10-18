import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Clock, Users, Coins } from "lucide-react"
import Link from "next/link"

interface CourseCardProps {
  title: string
  mentor: string
  thumbnail: string
  rating: number
  students: number
  duration: string
  price: string | number
  priceType: "free" | "points" | "premium" | "subscription"
  level: string
  category: string
}

export function CourseCard({
  title,
  mentor,
  thumbnail,
  rating,
  students,
  duration,
  price,
  priceType,
  level,
  category,
}: CourseCardProps) {
  return (
    <Link href="/courses/1">
      <Card className="group h-full overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/5">
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={thumbnail || "/placeholder.svg"}
            alt={title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          <Badge className="absolute right-2 top-2 bg-background/90 text-foreground hover:bg-background">
            {category}
          </Badge>
        </div>
        <CardContent className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <Badge variant="outline">{level}</Badge>
            <div className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="font-medium">{rating}</span>
            </div>
          </div>
          <h3 className="mb-2 line-clamp-2 text-lg font-semibold group-hover:text-primary">{title}</h3>
          <p className="mb-3 text-sm text-muted-foreground">by {mentor}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {duration}
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {students.toLocaleString()}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t p-4">
          <div className="flex items-center gap-1">
            {priceType === "free" ? (
              <span className="text-lg font-bold text-primary">Free</span>
            ) : priceType === "points" ? (
              <>
                <Coins className="h-4 w-4 text-primary" />
                <span className="text-lg font-bold">{price} SP</span>
              </>
            ) : priceType === "subscription" ? (
              <span className="text-sm font-medium text-muted-foreground">Subscription</span>
            ) : (
              <span className="text-lg font-bold">${price}</span>
            )}
          </div>
          <Button size="sm" variant="ghost" className="group-hover:bg-primary group-hover:text-primary-foreground">
            View Course
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}

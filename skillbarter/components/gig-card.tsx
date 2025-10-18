import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Clock, Coins, DollarSign } from "lucide-react"
import Link from "next/link"

interface GigCardProps {
  title: string
  freelancer: string
  avatar: string
  rating: number
  reviews: number
  deliveryTime: string
  pricePoints?: number
  priceMoney?: number
  category: string
  level: string
  thumbnail: string
}

export function GigCard({
  title,
  freelancer,
  avatar,
  rating,
  reviews,
  deliveryTime,
  pricePoints,
  priceMoney,
  category,
  level,
  thumbnail,
}: GigCardProps) {
  return (
    <Link href="/freelance/1">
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
          <div className="mb-3 flex items-center gap-2">
            <div className="h-8 w-8 overflow-hidden rounded-full bg-muted">
              <img src={avatar || "/placeholder.svg"} alt={freelancer} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-medium">{freelancer}</p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3 w-3 fill-accent text-accent" />
                <span className="font-medium">{rating}</span>
                <span>({reviews})</span>
              </div>
            </div>
            <Badge variant="outline" className="text-xs">
              {level}
            </Badge>
          </div>
          <h3 className="mb-2 line-clamp-2 font-semibold group-hover:text-primary">{title}</h3>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {deliveryTime} delivery
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t p-4">
          <div className="flex flex-col gap-1">
            {pricePoints && (
              <div className="flex items-center gap-1 text-sm">
                <Coins className="h-4 w-4 text-primary" />
                <span className="font-bold">{pricePoints} SP</span>
              </div>
            )}
            {priceMoney && (
              <div className="flex items-center gap-1 text-sm">
                <DollarSign className="h-4 w-4 text-accent" />
                <span className="font-bold">${priceMoney}</span>
              </div>
            )}
          </div>
          <Button size="sm" variant="ghost" className="group-hover:bg-primary group-hover:text-primary-foreground">
            View Gig
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}

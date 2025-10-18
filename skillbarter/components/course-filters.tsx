"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { SlidersHorizontal } from "lucide-react"
import { useState } from "react"

export function CourseFilters() {
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="space-y-4">
      <Button
        variant="outline"
        className="w-full gap-2 md:hidden bg-transparent"
        onClick={() => setShowFilters(!showFilters)}
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </Button>

      <Card className={`${showFilters ? "block" : "hidden"} md:block`}>
        <CardContent className="space-y-6 p-6">
          <div>
            <h3 className="mb-4 font-semibold">Category</h3>
            <div className="space-y-3">
              {[
                "Web Development",
                "Design",
                "Marketing",
                "Data Science",
                "Business",
                "Photography",
                "Music",
                "Languages",
              ].map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox id={category} />
                  <Label htmlFor={category} className="cursor-pointer text-sm font-normal">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Level</h3>
            <div className="space-y-3">
              {["Beginner", "Intermediate", "Advanced", "All Levels"].map((level) => (
                <div key={level} className="flex items-center space-x-2">
                  <Checkbox id={level} />
                  <Label htmlFor={level} className="cursor-pointer text-sm font-normal">
                    {level}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Price</h3>
            <div className="space-y-3">
              {["Free", "Skill Points", "Premium", "Subscription"].map((price) => (
                <div key={price} className="flex items-center space-x-2">
                  <Checkbox id={price} />
                  <Label htmlFor={price} className="cursor-pointer text-sm font-normal">
                    {price}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Duration</h3>
            <div className="space-y-4">
              <Slider defaultValue={[5]} max={20} step={1} />
              <p className="text-sm text-muted-foreground">Up to 5 hours</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Rating</h3>
            <div className="space-y-3">
              {["4.5+ Stars", "4.0+ Stars", "3.5+ Stars", "3.0+ Stars"].map((rating) => (
                <div key={rating} className="flex items-center space-x-2">
                  <Checkbox id={rating} />
                  <Label htmlFor={rating} className="cursor-pointer text-sm font-normal">
                    {rating}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Button variant="outline" className="w-full bg-transparent">
            Clear Filters
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

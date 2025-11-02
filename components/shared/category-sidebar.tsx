"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Package, Sparkles, Apple, Flower2, Shirt, Home, Gem } from "lucide-react"

const CATEGORIES = [
  { id: "all", name: "Todas las Categorías", icon: Package },
  { id: "Artesanía", name: "Artesanía", icon: Sparkles },
  { id: "Alimentos", name: "Alimentos", icon: Apple },
  { id: "Cosmética", name: "Cosmética", icon: Flower2 },
  { id: "Textil", name: "Textil", icon: Shirt },
  { id: "Decoración", name: "Decoración", icon: Home },
  { id: "Joyería", name: "Joyería", icon: Gem },
]

interface CategorySidebarProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
}

export function CategorySidebar({ selectedCategory, onSelectCategory }: CategorySidebarProps) {
  return (
    <div className="w-full h-full">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-foreground">Categorías</h2>
      </div>
      <ScrollArea className="h-[calc(100vh-8rem)]">
        <nav className="p-2 space-y-1">
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "ghost"}
                className="w-full justify-start gap-2"
                onClick={() => onSelectCategory(category.id)}
              >
                <Icon className="h-4 w-4" />
                {category.name}
              </Button>
            )
          })}
        </nav>
      </ScrollArea>
    </div>
  )
}

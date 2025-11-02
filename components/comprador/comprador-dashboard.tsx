"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Menu, Search } from "lucide-react"
import { ProductGrid } from "./product-grid"
import { CartSheet } from "./cart-sheet"
import { ProductDetailDialog } from "./product-detail-dialog"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { AppHeader } from "@/components/shared/app-header"
import { CategorySidebar } from "@/components/shared/category-sidebar"

const DEMO_PRODUCTS = [
  {
    id: "1",
    name: "Cesta de Mimbre Artesanal",
    price: 45.0,
    seller: "María García",
    category: "Artesanía",
    image: "/handmade-wicker-basket.jpg",
    description:
      "Hermosa cesta tejida a mano con mimbre natural. Perfecta para almacenamiento o decoración. Cada pieza es única y elaborada con técnicas tradicionales.",
  },
  {
    id: "2",
    name: "Miel Orgánica 500g",
    price: 12.5,
    seller: "Juan Martínez",
    category: "Alimentos",
    image: "/organic-honey-jar.jpg",
    description:
      "Miel pura de flores silvestres, cosechada de forma sostenible. Sin aditivos ni conservantes. Ideal para endulzar naturalmente tus alimentos.",
  },
  {
    id: "3",
    name: "Jabón Natural de Lavanda",
    price: 8.0,
    seller: "Ana López",
    category: "Cosmética",
    image: "/lavender-natural-soap.jpg",
    description:
      "Jabón artesanal elaborado con aceites esenciales de lavanda. Propiedades relajantes y aromáticas. Ideal para todo tipo de piel.",
  },
  {
    id: "4",
    name: "Bufanda de Lana Tejida",
    price: 35.0,
    seller: "Carmen Ruiz",
    category: "Textil",
    image: "/handknit-wool-scarf.jpg",
    description:
      "Bufanda tejida a mano con lana 100% natural. Suave, cálida y duradera. Disponible en varios colores naturales.",
  },
  {
    id: "5",
    name: "Mermelada de Fresa Casera",
    price: 6.5,
    seller: "Pedro Sánchez",
    category: "Alimentos",
    image: "/homemade-strawberry-jam.jpg",
    description:
      "Mermelada artesanal hecha con fresas frescas de temporada. Sin conservantes artificiales. Sabor auténtico y natural.",
  },
  {
    id: "6",
    name: "Maceta de Cerámica",
    price: 22.0,
    seller: "Laura Torres",
    category: "Decoración",
    image: "/ceramic-plant-pot.jpg",
    description:
      "Maceta de cerámica hecha a mano con diseños únicos. Perfecta para plantas pequeñas y medianas. Incluye plato base.",
  },
]

export function CompradorDashboard() {
  const [cart, setCart] = useState<any[]>([])
  const [showCart, setShowCart] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [showProductDetail, setShowProductDetail] = useState(false)

  const handleAddToCart = (product: any) => {
    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.id !== productId))
  }

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId)
    } else {
      setCart(cart.map((item) => (item.id === productId ? { ...item, quantity } : item)))
    }
  }

  const handleViewDetails = (product: any) => {
    setSelectedProduct(product)
    setShowProductDetail(true)
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const filteredProducts = DEMO_PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader userName="Carlos Rodríguez" userRole="Comprador" />

      <div className="flex flex-1">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden fixed bottom-4 left-4 z-40 h-12 w-12 rounded-full shadow-lg"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <CategorySidebar selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
          </SheetContent>
        </Sheet>

        <aside className="hidden md:block w-64 border-r bg-card">
          <div className="sticky top-16">
            <CategorySidebar selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Explorar Productos</h1>
                <p className="text-muted-foreground mt-1">Descubre productos artesanales únicos</p>
              </div>
              <Button onClick={() => setShowCart(true)} className="gap-2 relative">
                <ShoppingCart className="h-4 w-4" />
                Ver Carrito
                {cartItemCount > 0 && (
                  <span className="ml-1 px-2 py-0.5 rounded-full bg-primary-foreground text-primary text-xs font-semibold">
                    {cartItemCount}
                  </span>
                )}
              </Button>
            </div>

            {/* Search */}
            <Card>
              <CardContent className="pt-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Products */}
            <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} />
          </div>
        </main>
      </div>

      <CartSheet
        open={showCart}
        onOpenChange={setShowCart}
        cart={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        total={cartTotal}
      />

      <ProductDetailDialog
        product={selectedProduct}
        open={showProductDetail}
        onOpenChange={setShowProductDetail}
        onAddToCart={handleAddToCart}
      />
    </div>
  )
}

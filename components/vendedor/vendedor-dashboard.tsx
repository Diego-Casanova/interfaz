"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"
import { ProductList } from "./product-list"
import { AddProductDialog } from "./add-product-dialog"
import { ProductDetailDialog } from "./product-detail-dialog"
import { AppHeader } from "@/components/shared/app-header"

export function VendedorDashboard() {
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [products, setProducts] = useState([
    {
      id: "1",
      name: "Cesta de Mimbre Artesanal",
      price: 45.0,
      stock: 12,
      category: "Artesanía",
      image: "/handmade-wicker-basket.jpg",
      description: "Hermosa cesta tejida a mano con mimbre natural. Perfecta para almacenamiento o decoración.",
    },
    {
      id: "2",
      name: "Miel Orgánica 500g",
      price: 12.5,
      stock: 30,
      category: "Alimentos",
      image: "/organic-honey-jar.jpg",
      description: "Miel pura de flores silvestres, cosechada de forma sostenible. Sin aditivos ni conservantes.",
    },
    {
      id: "3",
      name: "Jabón Natural de Lavanda",
      price: 8.0,
      stock: 25,
      category: "Cosmética",
      image: "/lavender-natural-soap.jpg",
      description: "Jabón artesanal elaborado con aceites esenciales de lavanda. Propiedades relajantes.",
    },
  ])
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [showProductDetail, setShowProductDetail] = useState(false)

  const handleAddProduct = (product: any) => {
    setProducts([...products, { ...product, id: Date.now().toString() }])
    setShowAddProduct(false)
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const handleViewDetails = (product: any) => {
    setSelectedProduct(product)
    setShowProductDetail(true)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader userName="María García" userRole="Vendedor" />

      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Panel de Vendedor</h1>
              <p className="text-muted-foreground mt-1">Gestiona tus productos artesanales</p>
            </div>
            <Button onClick={() => setShowAddProduct(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Añadir Producto
            </Button>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Total Productos</CardDescription>
                <CardTitle className="text-3xl">{products.length}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Stock Total</CardDescription>
                <CardTitle className="text-3xl">{products.reduce((acc, p) => acc + p.stock, 0)}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Valor Inventario</CardDescription>
                <CardTitle className="text-3xl">
                  €{products.reduce((acc, p) => acc + p.price * p.stock, 0).toFixed(2)}
                </CardTitle>
              </CardHeader>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Mis Productos</CardTitle>
              <CardDescription>Gestiona tu catálogo de productos artesanales</CardDescription>
            </CardHeader>
            <CardContent>
              <ProductList products={products} onDelete={handleDeleteProduct} onViewDetails={handleViewDetails} />
            </CardContent>
          </Card>
        </div>
      </main>

      <AddProductDialog open={showAddProduct} onOpenChange={setShowAddProduct} onAdd={handleAddProduct} />

      <ProductDetailDialog product={selectedProduct} open={showProductDetail} onOpenChange={setShowProductDetail} />
    </div>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Store, ShoppingBag, Shield } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Store className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Feria Artesanal</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance text-foreground">
              Conectando Artesanos con Compradores
            </h2>
            <p className="text-xl text-muted-foreground mb-12 text-pretty">
              Una plataforma donde los vendedores pueden ofrecer sus productos artesanales y cosechados, y los
              compradores pueden descubrir productos únicos y auténticos.
            </p>

            {/* User Type Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Store className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Vendedor</CardTitle>
                  <CardDescription>Publica y gestiona tus productos artesanales</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link href="/vendedor/login">
                    <Button className="w-full" variant="default">
                      Iniciar Sesión
                    </Button>
                  </Link>
                  <Link href="/vendedor/registro">
                    <Button className="w-full bg-transparent" variant="outline">
                      Registrarse
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <ShoppingBag className="h-6 w-6 text-secondary" />
                  </div>
                  <CardTitle>Comprador</CardTitle>
                  <CardDescription>Descubre y compra productos únicos</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link href="/comprador/login">
                    <Button className="w-full" variant="default">
                      Iniciar Sesión
                    </Button>
                  </Link>
                  <Link href="/comprador/registro">
                    <Button className="w-full bg-transparent" variant="outline">
                      Registrarse
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle>Administrador</CardTitle>
                  <CardDescription>Gestiona usuarios y publicaciones</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link href="/admin/login">
                    <Button className="w-full" variant="default">
                      Acceso Admin
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h3 className="text-3xl font-bold text-center mb-12 text-foreground">Características de la Plataforma</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <h4 className="text-xl font-semibold text-foreground">Para Vendedores</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>✓ Publica productos con fotos y descripciones</li>
                  <li>✓ Gestiona tu inventario fácilmente</li>
                  <li>✓ Recibe notificaciones de ventas</li>
                  <li>✓ Panel de control intuitivo</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-semibold text-foreground">Para Compradores</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>✓ Explora productos artesanales únicos</li>
                  <li>✓ Búsqueda y filtros avanzados</li>
                  <li>✓ Carrito de compras sencillo</li>
                  <li>✓ Historial de pedidos</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2025 Feria Artesanal. Plataforma de demostración.</p>
          <p className="text-sm mt-2">Conectando comunidades artesanales</p>
        </div>
      </footer>
    </div>
  )
}

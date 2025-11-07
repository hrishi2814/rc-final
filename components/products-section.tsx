import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Droplets, Home, Building, Leaf } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Mr.Fresh All-Purpose",
    description: "Powerful all-purpose cleaner that's safe for your family and the environment.",
    category: "Home",
    features: ["Eco-Friendly", "Non-Toxic", "Multi-Surface"],
    icon: Home,
    image: "/blue-cleaning-product-bottle-with-eco-friendly-lab.jpg",
  },
  {
    id: 2,
    name: "Industrial Degreaser Pro",
    description: "Heavy-duty degreaser for commercial kitchens and industrial applications.",
    category: "Commercial",
    features: ["Heavy-Duty", "Fast-Acting", "Commercial Grade"],
    icon: Building,
    image: "/green-industrial-cleaning-product-bottle-with-prof.jpg",
  },
  {
    id: 3,
    name: "Mr.Fresh Detergent Powder",
    description: "Streak-free glass cleaner made with natural ingredients.",
    category: "Home",
    features: ["Streak-Free", "Natural", "Ammonia-Free"],
    icon: Droplets,
    image: "/amber-glass-cleaner-spray-bottle-with-natural-ingr.jpg",
  },
  {
    id: 4,
    name: "Mr.Fresh Dishwash Gel",
    description: "Complete floor care solution for all floor types with plant-based formula.",
    category: "Home",
    features: ["Plant-Based", "All Floors", "Long-Lasting"],
    icon: Leaf,
    image: "/set-of-eco-friendly-floor-cleaning-products-in-mod.jpg",
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4 text-balance">Our Product Range</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-body">
            Discover our comprehensive line of cleaning solutions designed for both home and commercial use.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const IconComponent = product.icon
            return (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                  <CardTitle className="text-lg font-heading">{product.name}</CardTitle>
                  <Badge variant="secondary" className="w-fit mx-auto font-body">
                    {product.category}
                  </Badge>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <CardDescription className="text-sm leading-relaxed font-body">{product.description}</CardDescription>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {product.features.map((feature) => (
                      <Badge key={feature} variant="outline" className="text-xs font-body">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent font-body">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
              
            )
          })}
        </div>

        <div className="flex justify-center mt-8">
          <Button >View All Products</Button>
        </div>
      </div>
    </section>
  )
}

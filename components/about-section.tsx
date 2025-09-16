import { Card, CardContent } from "@/components/ui/card"
import { Shield, Leaf, Award, Users } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "All our products are rigorously tested for safety and effectiveness.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Committed to sustainable practices and environmentally safe formulations.",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Industry-leading quality standards with proven results.",
  },
  {
    icon: Users,
    title: "Customer Focused",
    description: "Dedicated to providing exceptional service and support.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4 text-balance">
            Why Choose Rutuja Chemicals?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed font-body">
            With over a decade of experience in the cleaning industry, we're committed to providing high-quality,
            eco-friendly cleaning solutions that deliver exceptional results while protecting your family and the
            environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const IconComponent = value.icon
            return (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-body">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

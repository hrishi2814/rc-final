import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="home" className="bg-muted/30 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-balance leading-tight">
              <span className="text-primary">Rutuja Chemicals :</span>
              <br />
              Innovations for a Cleaner, Brighter World
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed font-body">
              High-Performance Cleaning Solutions for Home & Industry
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 font-body">
                Explore Our Products
              </Button>
              <Button variant="outline" size="lg" className="font-body bg-transparent">
                Learn More
              </Button>
            </div>
          </div>

          <div className="relative">
            <img
              src="/modern-kitchen-with-colorful-cleaning-products-bot.jpg"
              alt="Professional cleaning products in modern kitchen setting"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

import { Button } from "@/components/ui/button"
import { Leaf } from "lucide-react"

export function Header() {
  return (
    <header className="bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className=" p-2 ">
              {/* <Leaf className="h-6 w-6 text-primary-foreground" /> */}
              <img src="./logo.png" className="h-14 w-15 "></img>
            </div>
            {/* <img src="./logo.png" className="h-14 w-15 "></img> */}

            <span className="text-xl font-heading font-bold text-primary">Rutuja Chemicals</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-body">
            <a href="#home" className="text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="#products" className="text-foreground hover:text-primary transition-colors">
              Products
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              About Us
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </div>

          <Button className="hidden md:inline-flex font-body">Get Quote</Button>
        </nav>
      </div>
    </header>
  )
}

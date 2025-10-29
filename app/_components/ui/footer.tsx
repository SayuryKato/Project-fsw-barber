import { Copyright } from "lucide-react"
import { Card, CardContent } from "./card"

const Footer = () => {
  return (
    <footer>
      <Card className="rounded-none">
        <CardContent>
          <p className="flex items-center gap-1 text-sm text-gray-400">
            <Copyright size={12} />
            2025 - Todos os direitos reservados.
            <span className="font-bold">WebBarber</span>
          </p>
        </CardContent>
      </Card>
    </footer>
  )
}

export default Footer

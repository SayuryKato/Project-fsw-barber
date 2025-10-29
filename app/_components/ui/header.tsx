import Image from "next/image"
import { Card, CardContent } from "./card"
import SiderbarButton from "./sidebar-button"

const Header = () => {
  return (
    <Card className="rounded-none">
      <CardContent className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image
            className="rounded-4xl"
            src="/logo.png"
            alt="Logo"
            width={50}
            height={50}
          />
          <p className="text-sm">WEBBARBER</p>
        </div>

        <SiderbarButton />
      </CardContent>
    </Card>
  )
}

export default Header

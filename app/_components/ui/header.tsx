import Image from "next/image"
import { Card, CardContent } from "./card"
import SiderbarButton from "./sidebar-button"
import Link from "next/link"

const Header = () => {
  return (
    <Card className="rounded-none">
      <CardContent className="flex items-center justify-between">
        <Link href={"/"} className="flex items-center gap-2">
          <Image src="/logo.png" alt="Logo" width={40} height={40} />
          <p className="text-sm">WEBBARBER</p>
        </Link>

        <SiderbarButton />
      </CardContent>
    </Card>
  )
}

export default Header

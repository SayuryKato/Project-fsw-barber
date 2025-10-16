import Image from "next/image"
import { Card, CardContent } from "./card"
import { Button } from "./button"
import { CalendarIcon, HomeIcon, LogOutIcon, MenuIcon } from "lucide-react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet"
import { quickSearchOptions } from "@/app/_constantes/search"
import { Avatar, AvatarImage } from "@radix-ui/react-avatar"
import Link from "next/link"

const Header = () => {
  return (
    <Card>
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

        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline">
              <MenuIcon />
            </Button>
          </SheetTrigger>

          <SheetContent className="overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>

            {/* Perfil */}
            <div className="flex gap-4 border-b border-solid p-5">
              <Avatar>
                <AvatarImage
                  className="h-10 w-10 rounded-full"
                  src="/logo.png"
                />
              </Avatar>

              <div>
                <p className="font-bold">Sayury Kato</p>
                <p className="text-xs">sayury.kato27@gmail.com</p>
              </div>
            </div>

            {/* Menu */}
            <div className="flex flex-col gap-4 border-b border-solid p-5">
              <SheetClose asChild>
                <Button className="justify-start gap-2" asChild>
                  <Link href="/">
                    <HomeIcon size={18} />
                    Início
                  </Link>
                </Button>
              </SheetClose>

              <Button className="justify-start gap-2" variant="ghost">
                <CalendarIcon size={18} />
                Agendamento
              </Button>
            </div>

            <div className="flex flex-col gap-4 border-b border-solid p-5">
              {quickSearchOptions.map((option) => (
                <Button
                  className="justify-start gap-2"
                  variant="ghost"
                  key={option.label}
                >
                  <Image
                    src={option.icon}
                    alt={option.label}
                    height={18}
                    width={18}
                  />
                  <p>{option.label}</p>
                </Button>
              ))}
            </div>

            <div className="flex flex-col gap-2 border-b border-solid p-5">
              <Button variant="destructive">
                <LogOutIcon size={18} />
                Sair da conta
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </CardContent>
    </Card>
  )
}

export default Header

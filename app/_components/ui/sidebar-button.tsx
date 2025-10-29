"use client"

import Image from "next/image"
import { Button } from "./button"
import {
  LayoutDashboard,
  HomeIcon,
  LogInIcon,
  LogOutIcon,
  MenuIcon,
} from "lucide-react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet"
import { quickSearchOptions } from "@/app/_constantes/search"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog"
import { signIn, signOut, useSession } from "next-auth/react"
import { Avatar, AvatarImage } from "./avatar"

const SiderbarButton = () => {
  const { data } = useSession()
  const handleLoginWithGoogleClick = () => signIn("google")
  const handleSingOut = () => signOut()

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="icon" variant="secondary">
          <MenuIcon />
        </Button>
      </SheetTrigger>

      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        {/* Perfil */}
        <div className="flex items-center justify-between gap-4 border-b border-solid p-5">
          {data?.user ? (
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage
                  className="h-10 w-10 rounded-full"
                  src={data?.user?.image || "/logo.png"}
                />
              </Avatar>

              <div>
                <p className="font-bold">{data?.user?.name || "-"}</p>
                <p className="text-xs">{data?.user?.email || "-"}</p>
              </div>
            </div>
          ) : (
            <>
              <h2 className="font-bold">Olá, faça seu login!</h2>

              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <LogInIcon />
                  </Button>
                </DialogTrigger>

                <DialogContent className="w-[90%]">
                  <DialogHeader>
                    <DialogTitle>Faça login na plataforma</DialogTitle>
                    <DialogDescription>
                      Conect-se usando sua conta do Google.
                    </DialogDescription>
                  </DialogHeader>

                  <Button
                    variant="outline"
                    onClick={handleLoginWithGoogleClick}
                  >
                    <Image
                      src="/google.svg"
                      alt="Icon google"
                      width={18}
                      height={18}
                    />
                    Google
                  </Button>
                </DialogContent>
              </Dialog>
            </>
          )}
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
            <LayoutDashboard size={18} />
            Dashboard
          </Button>
        </div>

        <div className="flex flex-col gap-4 border-b border-solid p-5">
          {quickSearchOptions.map((option) => (
            <SheetClose asChild key={option.label}>
              <Button className="justify-start gap-2" variant="ghost">
                <Image
                  src={option.icon}
                  alt={option.label}
                  height={18}
                  width={18}
                />
                <p>{option.label}</p>
              </Button>
            </SheetClose>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-b border-solid p-5">
          <Button variant="destructive" onClick={handleSingOut}>
            <LogOutIcon size={18} />
            Sair da conta
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default SiderbarButton

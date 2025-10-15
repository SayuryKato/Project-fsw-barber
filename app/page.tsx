import { Copyright, SearchIcon } from "lucide-react"
import { Button } from "./_components/ui/button"
import Header from "./_components/ui/header"
import { Input } from "./_components/ui/input"
import Image from "next/image"
import { Card, CardContent } from "./_components/ui/card"
import { db } from "./_lib/prisma"
import BarbershhopItem from "./_components/ui/barbershop-item"
import { quickSearchOptions } from "./_constantes/search"
import BookingItem from "./_components/booking-item"

const Home = async () => {
  const barbershops = await db.barbershop.findMany({})
  const popularBarbershops = await db.barbershop.findMany({
    orderBy: {
      name: "desc",
    },
  })

  return (
    <div>
      {/* header */}
      <Header />
      <div className="flex flex-col gap-6 p-5">
        <div>
          <h2 className="text-xl font-bold">Olá. Sayury!</h2>
          <p>Quarta-feira, 15 de Outubro.</p>
        </div>

        {/* Busca */}
        <div className="flex items-center gap-2">
          <Input placeholder="Faça sua busca..." />
          <Button>
            <SearchIcon />
          </Button>
        </div>

        {/* Busca rápida */}
        <div className="flex gap-3 overflow-x-scroll [&::-webkit-scrollbar]:hidden">
          {quickSearchOptions.map((option) => (
            <Button variant="secondary" key={option.label}>
              <Image
                src={option.icon}
                width={16}
                height={16}
                alt={option.label}
              />
              {option.label}
            </Button>
          ))}
        </div>

        {/* Imagem BANNER */}
        <div className="relative h-[180px] w-full">
          <Image
            src="/banner01.jpg"
            fill
            className="rounded-xl object-cover"
            alt="Banner barbearia"
          />
        </div>

        {/* Agendamento */}
        <BookingItem />

        {/* Recomendados */}
        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-bold text-gray-400">RECOMENDADOS</h2>
          <div className="flex gap-2 overflow-auto [&::-webkit-scrollbar]:hidden">
            {barbershops.map((barbershop) => (
              <BarbershhopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </div>
        </div>
        {/* Populares */}
        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-bold text-gray-400">RECOMENDADOS</h2>
          <div className="flex gap-2 overflow-auto [&::-webkit-scrollbar]:hidden">
            {popularBarbershops.map((barbershop) => (
              <BarbershhopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <Card>
          <CardContent>
            <p className="flex items-center gap-1 text-sm text-gray-400">
              <Copyright size={12} />
              2025 - Todos os direitos reservados.{" "}
              <span className="font-bold">WebBarber</span>
            </p>
          </CardContent>
        </Card>
      </footer>
    </div>
  )
}

export default Home

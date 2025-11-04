import { Button } from "./_components/ui/button"
import Header from "./_components/ui/header"
import Image from "next/image"
import { db } from "./_lib/prisma"
import BarbershhopItem from "./_components/ui/barbershop-item"
import { quickSearchOptions } from "./_constantes/search"
import BookingItem from "./_components/ui/booking-item"
import Search from "./_components/ui/search"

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
        {/* <div>
          <h2 className="text-xl font-bold">{data?.user?.name || "Olá, faça seu login!"}</h2>
          <p>Quarta-feira, 15 de Outubro.</p>
        </div> */}

        {/* Busca */}
        <Search />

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
    </div>
  )
}

export default Home

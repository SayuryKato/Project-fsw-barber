import BarbershhopItem from "../_components/ui/barbershop-item"
import Header from "../_components/ui/header"
import Search from "../_components/ui/search"
import { db } from "../_lib/prisma"

interface BarbershopsPageProps {
  searchParams: {
    search?: string
  }
}

const BarbershopsPage = async ({ searchParams }: BarbershopsPageProps) => {
  const barbershops = await db.barbershop.findMany({
    where: {
      name: {
        contains: searchParams?.search,
        mode: "insensitive",
      },
    },
  })

  return (
    <div>
      <Header />
      <div className="flex flex-col gap-6 p-5">
        <Search />
        <h2 className="text-xs font-bold text-gray-400">
          Resultados para {`"${searchParams.search}"`}
        </h2>
        <div className="grid grid-cols-2">
          {barbershops.map((barbershops) => (
            <BarbershhopItem key={barbershops.id} barbershop={barbershops} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default BarbershopsPage

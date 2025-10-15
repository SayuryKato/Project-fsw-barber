import { SearchIcon } from "lucide-react"
import { Button } from "./_components/ui/button"
import Header from "./_components/ui/header"
import { Input } from "./_components/ui/input"
import Image from "next/image"
import { Card, CardContent } from "./_components/ui/card"
import { Badge } from "./_components/ui/badge"
import { Avatar, AvatarImage } from "./_components/ui/avatar"
import { db } from "./_lib/prisma"
import BarbershhopItem from "./_components/ui/barbershop-item"

const Home = async () => {
  const barbershops = await db.barbershop.findMany({})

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

        {/* Imagem */}
        <div className="relative h-[180px] w-full">
          <Image
            src="/banner01.jpg"
            fill
            className="rounded-xl object-cover"
            alt="Banner barbearia"
          />
        </div>

        {/* Agendamento */}
        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-bold text-gray-400">AGENDAMENTOS</h2>
          <Card className="p-0">
            <CardContent className="flex justify-between p-0">
              {/* Esquerda */}
              <div className="flex flex-col gap-2 py-5 pl-5">
                <Badge className="w-fit">Confirmado</Badge>
                <h3 className="font-semibold">Corte de Cabelo</h3>

                <div className="flex items-center">
                  <Avatar>
                    <AvatarImage src="https://utfs.io/f/c97a2dc9-cf62-468b-a851-bfd2bdde775f-16p.png" />
                  </Avatar>
                  <p className="text-sm">Barbearia Exemplo</p>
                </div>
              </div>

              {/* Direita */}
              <div className="flex flex-col items-center justify-center border-l-2 border-solid px-5 py-0">
                <p className="text-sm text-gray-500">Outubro</p>
                <h3>15</h3>
                <p className="text-sm text-gray-500">15:00</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-bold text-gray-400">RECOMENDADOS</h2>
          <div className="flex gap-2 overflow-auto [&::-webkit-scrollbar]:hidden">
            {barbershops.map((barbershop) => (
              <BarbershhopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

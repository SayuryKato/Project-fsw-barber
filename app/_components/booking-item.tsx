import { Avatar, AvatarImage } from "./ui/avatar"
import { Badge } from "./ui/badge"
import { Card, CardContent } from "./ui/card"

const BookingItem = () => {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xs font-bold text-gray-400">AGENDAMENTOS</h2>
      <Card className="p-0">
        <CardContent className="flex justify-between p-0">
          {/* Esquerda */}
          <div className="flex flex-col gap-2 py-5 pl-5">
            <Badge className="w-fit">Confirmado</Badge>
            <h3 className="font-semibold">Corte de Cabelo</h3>

            <div className="flex items-center gap-1">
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
  )
}

export default BookingItem

import { Button } from "@/app/_components/ui/button"
import PhoneItem from "@/app/_components/ui/phone-item"
import ServiceItem from "@/app/_components/ui/service-item"
import SiderbarButton from "@/app/_components/ui/sidebar-button"
import { db } from "@/app/_lib/prisma"
import { ChevronLeftIcon, MapPinIcon, StarIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

interface BarbershopsPageProps {
  params: {
    id: string
  }
}

const BarbershopsPage = async ({ params }: BarbershopsPageProps) => {
  const barbershop = await db.barbershop.findUnique({
    where: {
      id: params.id,
    },
    include: {
      services: true,
    },
  })

  if (!barbershop) {
    return notFound()
  }

  return (
    <div>
      {/* Imagem */}
      <div className="relative h-[250px] w-full">
        <Image
          src={barbershop?.imageUrl || "/logo.png"}
          fill
          className="object-cover"
          alt={barbershop?.name || "Imagem da barbearia"}
        />
        <h1>{barbershop?.name || "-"}</h1>

        <div className="absolute top-4 flex w-full justify-between px-4">
          <Button size="icon" variant="secondary" asChild>
            <Link href="/">
              <ChevronLeftIcon />
            </Link>
          </Button>

          <SiderbarButton />
        </div>
      </div>

      {/* Informações Rate */}
      <div className="border-b border-solid p-5">
        <h1 className="mb-3 text-xl font-bold">{barbershop?.name || "-"}</h1>

        <div className="mb-2 flex items-center gap-1">
          <MapPinIcon className="text-blue-600" size={18} />
          <p className="text-sm">{barbershop?.address || "-"}</p>
        </div>

        <div className="flex items-center gap-1">
          <StarIcon className="fill-amber-300 text-amber-300" size={18} />
          <p className="text-sm">5.0 (499 avaliações)</p>
        </div>
      </div>

      {/* Decrição */}
      <div className="space-y-3 border-b border-solid p-5">
        <h2 className="text-xs font-bold text-gray-400 uppercase">Sobre nós</h2>
        <p className="text-justify text-sm">{barbershop?.description || "-"}</p>
      </div>

      {/* Serviços */}
      <div className="space-y-3 border-b border-solid p-5">
        <h2 className="text-xs font-bold text-gray-400 uppercase">Serviços</h2>
        {barbershop.services.map((service) => (
          <div className="space-y-3" key={service.id}>
            <ServiceItem
              key={service.id}
              service={service}
              barbershop={barbershop}
            />
          </div>
        ))}
      </div>

      {/* Contato */}
      <div className="space-y-3 p-5">
        {barbershop.phone.map((phone, index) => (
          <PhoneItem phone={phone} key={index} />
        ))}
      </div>
    </div>
  )
}

export default BarbershopsPage

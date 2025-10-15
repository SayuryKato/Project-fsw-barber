import { SearchIcon } from "lucide-react"
import { Button } from "./_components/ui/button"
import Header from "./_components/ui/header"
import { Input } from "./_components/ui/input"
import Image from "next/image"
const Home = () => {
  return (
    <div>
      {/* header */}
      <Header />
      <div className="p-5">
        <h2 className="text-xl font-bold">Olá. Sayury!</h2>
        <p>Quarta-feira, 15 de Outubro.</p>

        <div className="mt-6 flex items-center gap-2">
          <Input placeholder="Faça sua busca?" />
          <Button>
            <SearchIcon />
          </Button>
        </div>

        <div className="relative mt-6 h-[180px] w-full">
          <Image
            src="/banner01.jpg"
            fill
            className="rounded-xl object-cover"
            alt="Banner barbearia"
          />
        </div>
      </div>
    </div>
  )
}

export default Home

"use client"

import { SmartphoneIcon } from "lucide-react"
import { Button } from "./button"
import { toast } from "sonner"

interface PhoneItemProps {
  phone: string
}
const PhoneItem = ({ phone }: PhoneItemProps) => {
  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Número copiado para a área de transferência!")
  }

  return (
    <div className="flex justify-between">
      {/* Esquerda */}
      <div className="flex items-center gap-2">
        <SmartphoneIcon />
        <p className="text-sm">{phone}</p>
      </div>

      {/* Direita */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleCopyToClipboard(phone)}
      >
        Copiar
      </Button>
    </div>
  )
}

export default PhoneItem

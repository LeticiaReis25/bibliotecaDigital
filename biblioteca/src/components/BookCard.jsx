import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { emit } from '@/lib/eventBus'

export default function BookCard({
  book,
  emprestado,
  onBorrow,
}) {
  const [checking, setChecking] = useState(false)
  const [availability, setAvailability] = useState('')

  const { title, author, genre, pages, available } = book

  function checkAvailability() {
    if (checking) return

    setChecking(true)
    setAvailability('')

    // Simula uma consulta que demora para responder.
    new Promise((resolve) => {
      setTimeout(() => resolve(available), 1200)
    }).then((result) => {
      const message = result
        ? 'Disponível para empréstimo'
        : 'Indisponível no momento'

      setAvailability(message)
      setChecking(false)

      emit({
        type: 'Consulta concluída',
        message: `Consulta de "${title}": ${message}`,
      })
    })
  }

  return (
    <Card className="group flex h-full flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader>
        <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-primary/10 transition-transform group-hover:scale-[1.03]">
          <span className="text-5xl font-bold text-primary">
            {title.charAt(0)}
          </span>
        </div>

        <CardTitle>{title}</CardTitle>
        <CardDescription>{author}</CardDescription>
      </CardHeader>

      <CardContent className="mt-auto space-y-3">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{genre}</span>
          <span>{pages} páginas</span>
        </div>

        <p className="text-sm font-medium">
          {available ? 'Disponível' : 'Indisponível'}
        </p>

        <div className="flex flex-col gap-2">
          <Button
            disabled={!available || emprestado}
           onClick={() => onBorrow(book)}
          >
            {emprestado ? 'Emprestado' : 'Emprestar'}
          </Button>

          <Button
            variant="outline"
            disabled={checking}
            onClick={checkAvailability}
          >
            {checking ? 'Consultando...' : 'Consultar disponibilidade'}
          </Button>
        </div>

        {availability && (
          <p className="text-sm font-medium" role="status">
            {availability}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
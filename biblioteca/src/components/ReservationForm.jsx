import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { emit } from '@/lib/eventBus'

export default function ReservationForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedEmail = email.trim()
    const atIndex = trimmedEmail.indexOf('@')
    const dotIndex = trimmedEmail.lastIndexOf('.')

    if (
      !trimmedEmail ||
      atIndex < 1 ||
      dotIndex <= atIndex + 1 ||
      dotIndex === trimmedEmail.length - 1
    ) {
      setError('Digite um e-mail válido para continuar.')
      setSuccess(false)
      return
    }

    setError('')
    setSuccess(true)

    emit({
      type: 'Reserva realizada',
      message: `Reserva solicitada pelo e-mail ${trimmedEmail}`,
    })

    setEmail('')
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservar um livro</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
              setSuccess(false)
            }}
          />

          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="text-sm text-green-600" role="status">
              Reserva solicitada com sucesso!
            </p>
          )}

          <Button type="submit" className="w-full">
            Solicitar reserva
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function LoanPanel({ loans, onReturn }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Meus empréstimos</h2>

      {loans.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Você ainda não possui livros emprestados.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {loans.map((book) => (
            <Card key={book.id}>
              <CardHeader>
                <CardTitle className="text-base">
                  {book.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {book.author}
                </p>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => onReturn(book.id)}
                >
                  Devolver livro
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}
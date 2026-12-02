import BookCard from './BookCard'

export default function BookGrid({
  books,
  emprestimos,
  onBorrow,
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">
        Catálogo de livros
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            emprestado={emprestimos.some(
              (item) => item.id === book.id
            )}
            onBorrow={() => onBorrow(book)}
          />
        ))}
      </div>

      {books.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">
          Nenhum livro encontrado neste gênero.
        </p>
      )}
    </section>
  )
}
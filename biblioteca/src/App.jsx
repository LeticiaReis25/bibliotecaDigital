import { useMemo, useState } from 'react'
import { books, genres } from '@/data/books'
import { emit } from '@/lib/eventBus'

import Header from '@/components/Header'
import FilterBar from '@/components/FilterBar'
import BookGrid from '@/components/BookGrid'
import LoanPanel from '@/components/LoanPanel'
import ReservationForm from '@/components/ReservationForm'
import ActivityPanel from '@/components/ActivityPanel'
import Footer from '@/components/Footer'

export default function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [loans, setLoans] = useState([])
  const [isDark, setIsDark] = useState(false)

  const filteredBooks = useMemo(() => {
    if (activeGenre === 'Todos') return books

    return books.filter((book) => book.genre === activeGenre)
  }, [activeGenre])

  function handleBorrow(book) {
    setLoans((previousLoans) => {
      if (previousLoans.some((item) => item.id === book.id)) {
        return previousLoans
      }

      return [...previousLoans, book]
    })

    emit({
      type: 'Empréstimo realizado',
      message: `O livro "${book.title}" foi emprestado.`,
    })
  }

  function handleReturn(bookId) {
    const returnedBook = loans.find((book) => book.id === bookId)

    setLoans((previousLoans) =>
      previousLoans.filter((book) => book.id !== bookId)
    )

    if (returnedBook) {
      emit({
        type: 'Livro devolvido',
        message: `O livro "${returnedBook.title}" foi devolvido.`,
      })
    }
  }

  function handleToggleTheme() {
    setIsDark((previousTheme) => !previousTheme)
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-background text-foreground transition-colors">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
          <Header
            loanCount={loans.length}
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
          />

          <main className="space-y-8">
            <FilterBar
              genres={genres}
              activeGenre={activeGenre}
              onGenreChange={setActiveGenre}
            />

            <BookGrid
              books={filteredBooks}
              emprestimos={loans}
              onBorrow={handleBorrow}
            />

            <LoanPanel
              loans={loans}
              onReturn={handleReturn}
            />

            <ReservationForm />

            <ActivityPanel />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  )
}
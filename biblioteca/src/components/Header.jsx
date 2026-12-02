import { Button } from '@/components/ui/button'

export default function Header({
  loanCount,
  isDark,
  onToggleTheme,
}) {
  return (
    <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Biblioteca Horizonte
        </h1>

        <p className="hidden text-sm text-muted-foreground sm:inline">
          Um espaço para descobrir novas histórias.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold">
          Empréstimos ({loanCount})
        </span>

        <Button variant="outline" onClick={onToggleTheme}>
          {isDark ? 'Tema claro' : 'Tema escuro'}
        </Button>
      </div>
    </header>
  )
}
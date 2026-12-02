import { Button } from '@/components/ui/button'

export default function FilterBar({
  genres,
  activeGenre,
  onGenreChange,
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">
        Explorar por gênero
      </h2>

      <div className="flex flex-wrap gap-2">
        {genres.map((genre) => (
          <Button
            key={genre}
            variant={activeGenre === genre ? 'default' : 'outline'}
            aria-pressed={activeGenre === genre}
            onClick={() => onGenreChange(genre)}
          >
            {genre}
          </Button>
        ))}
      </div>
    </section>
  )
}
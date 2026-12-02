import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { subscribe } from '@/lib/eventBus'

export default function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const unsubscribe = subscribe((event) => {
      setActivities((previousActivities) =>
        [event, ...previousActivities].slice(0, 5)
      )
    })

    return unsubscribe
  }, [])

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Atividades recentes</h2>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Histórico da biblioteca</CardTitle>
        </CardHeader>

        <CardContent>
          {activities.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Nenhuma atividade registrada ainda.
            </p>
          ) : (
            <ul className="space-y-3">
              {activities.map((activity, index) => (
                <li
                  key={`${activity.type}-${index}`}
                  className="border-b border-border pb-3 last:border-0"
                >
                  <p className="text-sm font-semibold">{activity.type}</p>
                  <p className="text-sm text-muted-foreground">
                    {activity.message}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
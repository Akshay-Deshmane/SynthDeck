import { Button } from '#/components/ui/button'
import { Switch } from '#/components/ui/switch'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div>
    

      <Button></Button>

      <h1>This is home page</h1>

      <Switch/>
    </div>
  )
}

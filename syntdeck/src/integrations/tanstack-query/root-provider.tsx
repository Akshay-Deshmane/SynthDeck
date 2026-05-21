// import { QueryClient } from '@tanstack/react-query'

// export function getContext() {
//   const queryClient = new QueryClient()

//   return {
//     queryClient,
//   }
// }
// export default function TanstackQueryProvider() {}








import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { ReactNode } from 'react'

const queryClient = new QueryClient()

export function getContext() {
  return {
    queryClient,
  }
}

export default function TanstackQueryProvider({
  children,
}: {
  children: ReactNode
}) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  )
}
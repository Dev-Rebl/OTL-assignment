import { queryOptions } from '@tanstack/react-query'
import { getConcepts } from '../api/client'

export const conceptsQueryOptions = queryOptions({
  queryKey: ['concepts'],
  queryFn: ({ signal }) => getConcepts(signal),
})

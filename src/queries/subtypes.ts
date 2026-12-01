import { queryOptions } from '@tanstack/react-query'
import { getDirectSubtypeRelations } from '../api/client'

export const directSubtypeRelationsQueryOptions = queryOptions({
  queryKey: ['direct-subtype-relations'],
  queryFn: ({ signal }) => getDirectSubtypeRelations(signal),
})

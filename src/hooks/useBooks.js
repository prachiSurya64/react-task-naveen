import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '../apis/bookApi'

export const useBooks = () => {
  const qc = useQueryClient()

  const q = useQuery({
    queryKey: ['books'],
    queryFn: api.fetchBooks,
    staleTime: 1000 * 60 * 2,
    
  })

  const create = useMutation({
    mutationFn: api.createBook,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  })

  const update = useMutation({
    mutationFn: ({ id, book }) => api.updateBook(id, book),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  })

  const remove = useMutation({
    mutationFn: api.deleteBook,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  })

  return { ...q, create, update, remove }
}

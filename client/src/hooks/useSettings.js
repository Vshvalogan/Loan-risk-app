import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getProviders, addProvider, activateProvider, deleteProvider,
  getPrompts, addPrompt, activatePrompt, updatePrompt
} from '../api/settings'

export function useProviders() {
  return useQuery({ queryKey: ['providers'], queryFn: getProviders })
}

export function usePrompts() {
  return useQuery({ queryKey: ['prompts'], queryFn: getPrompts })
}

export function useProviderMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries(['providers'])

  const add = useMutation({ mutationFn: addProvider, onSuccess: invalidate })
  const activate = useMutation({ mutationFn: activateProvider, onSuccess: invalidate })
  const remove = useMutation({ mutationFn: deleteProvider, onSuccess: invalidate })

  return { add, activate, remove }
}

export function usePromptMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries(['prompts'])

  const add = useMutation({ mutationFn: addPrompt, onSuccess: invalidate })
  const activate = useMutation({ mutationFn: activatePrompt, onSuccess: invalidate })
  const update = useMutation({ mutationFn: ({ id, data }) => updatePrompt(id, data), onSuccess: invalidate })

  return { add, activate, update }
}
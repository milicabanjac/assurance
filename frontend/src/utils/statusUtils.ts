import { AccumulationStatus } from 'types'

export function getStatusColorScheme(status: AccumulationStatus): string {
  if (status === AccumulationStatus.ACTIVE) return '1'
  if (status === AccumulationStatus.DRAFT) return '3'
  return '2'
}

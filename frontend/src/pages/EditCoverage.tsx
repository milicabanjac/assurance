import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Form,
  FormItem,
  Label,
  Input,
  Select,
  Option,
  Button,
  FlexBox,
  Card,
  CardHeader,
  MessageStrip,
  BusyIndicator
} from '@ui5/webcomponents-react'
import '@ui5/webcomponents-icons/dist/navigation-left-arrow.js'
import { coveragesApi, accumulationsApi } from 'services/api'
import { Accumulation, Coverage } from 'types'

export const EditCoverage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [coverage, setCoverage] = useState<Coverage | null>(null)
  const [name, setName] = useState('')
  const [sumInsured, setSumInsured] = useState('')
  const [accumulationId, setAccumulationId] = useState<number | null>(null)
  const [accumulations, setAccumulations] = useState<Accumulation[]>([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)

  useEffect(() => {
    if (id) {
      loadData(Number(id))
    }
  }, [id])

  const loadData = async (coverageId: number) => {
    try {
      const [coverageData, accumulationsResponse] = await Promise.all([
        coveragesApi.getById(coverageId),
        accumulationsApi.search({ page: 0, size: 100 })
      ])
      
      setCoverage(coverageData)
      setName(coverageData.name)
      setSumInsured(coverageData.sumInsured.toString())
      setAccumulationId(coverageData.accumulationId)
      // Only show accumulations with matching Class of Business
      setAccumulations(accumulationsResponse.content.filter(
        (acc) => acc.classOfBusiness === coverageData.classOfBusiness
      ))
    } catch (err) {
      console.error('Failed to load data:', err)
      setError('Failed to load coverage data')
    } finally {
      setInitialLoading(false)
    }
  }

  const handleSubmit = async () => {
    
    if (!name.trim()) {
      setError('Name is required')
      return
    }

    if (!sumInsured || parseFloat(sumInsured) <= 0) {
      setError('Sum insured must be a positive number')
      return
    }

    if (!accumulationId || !id) {
      setError('Invalid data')
      return
    }

    try {
      setLoading(true)
      setError('')
      const updated = await coveragesApi.update(Number(id), {
        name: name.trim(),
        sumInsured: parseFloat(sumInsured),
        classOfBusiness: coverage!.classOfBusiness,
        accumulationId
      })
      setSuccess('Coverage updated successfully!')
      setTimeout(() => navigate(`/accumulations/${updated.accumulationId}`), 1500)
    } catch (err: any) {
      setError(err.message || 'Failed to update coverage')
    } finally {
      setLoading(false)
    }
  }

  if (initialLoading) {
    return (
      <FlexBox justifyContent="Center" alignItems="Center" style={{ height: '100%' }}>
        <BusyIndicator active />
      </FlexBox>
    )
  }

  if (!coverage) {
    return <div style={{ padding: '2rem' }}>Coverage not found</div>
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <FlexBox alignItems="Center" style={{ marginBottom: '2rem', gap: '1rem' }}>
        <Button icon="navigation-left-arrow" onClick={() => navigate(`/accumulations/${coverage.accumulationId}`)}>
          Back
        </Button>
        <h1>Edit Coverage</h1>
      </FlexBox>

      <Card header={<CardHeader titleText="Coverage Details" />}>
        <div style={{ padding: '2rem' }}>
          {error && (
            <MessageStrip design="Negative" style={{ marginBottom: '1rem' }}>
              {error}
            </MessageStrip>
          )}
          {success && (
            <MessageStrip design="Positive" style={{ marginBottom: '1rem' }}>
              {success}
            </MessageStrip>
          )}

          <Form>
            <FormItem>
              <Label>Name *</Label>
              <Input
                value={name}
                onInput={(e: any) => setName(e.target.value)}
                required
                style={{ width: '100%' }}
              />
            </FormItem>

            <FormItem>
              <Label>Sum Insured *</Label>
              <Input
                value={sumInsured}
                onInput={(e: any) => setSumInsured(e.target.value)}
                type="Number"
                required
                style={{ width: '100%' }}
              />
            </FormItem>

            <FormItem>
              <Label>Class of Business (Read-only)</Label>
              <Input value={coverage.classOfBusiness} readonly style={{ width: '100%' }} />
            </FormItem>

            <FormItem>
              <Label>Accumulation *</Label>
              <Select
                onChange={(e: any) => setAccumulationId(Number(e.detail.selectedOption.value))}
                style={{ width: '100%' }}
              >
                {accumulations.map((acc) => (
                  <Option
                    key={acc.id}
                    value={acc.id.toString()}
                    selected={acc.id === accumulationId}
                  >
                    {acc.name} ({acc.classOfBusiness})
                  </Option>
                ))}
              </Select>
            </FormItem>

            <FlexBox justifyContent="End" style={{ gap: '0.5rem', marginTop: '1rem' }}>
              <Button onClick={() => navigate(`/accumulations/${coverage.accumulationId}`)}>
                Cancel
              </Button>
              <Button design="Emphasized" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </Button>
            </FlexBox>
          </Form>
        </div>
      </Card>
    </div>
  )
}

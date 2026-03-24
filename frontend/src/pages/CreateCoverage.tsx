import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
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
import { ClassOfBusiness, Accumulation } from 'types'

export const CreateCoverage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [name, setName] = useState('')
  const [sumInsured, setSumInsured] = useState('')
  const [classOfBusiness, setClassOfBusiness] = useState<ClassOfBusiness>(ClassOfBusiness.FIRE)
  const [accumulationId, setAccumulationId] = useState<number | null>(
    location.state?.accumulationId || null
  )
  const [accumulations, setAccumulations] = useState<Accumulation[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingAccumulations, setLoadingAccumulations] = useState(true)

  useEffect(() => {
    loadAccumulations()
  }, [])

  const loadAccumulations = async () => {
    try {
      const response = await accumulationsApi.search({ page: 0, size: 100 })
      setAccumulations(response.content)
    } catch (err) {
      console.error('Failed to load accumulations:', err)
    } finally {
      setLoadingAccumulations(false)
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

    if (!accumulationId) {
      setError('Please select an accumulation')
      return
    }

    try {
      setLoading(true)
      setError('')
      const created = await coveragesApi.create({
        name: name.trim(),
        sumInsured: parseFloat(sumInsured),
        classOfBusiness,
        accumulationId
      })
      navigate(`/accumulations/${created.accumulationId}`)
    } catch (err: any) {
      setError(err.message || 'Failed to create coverage')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <FlexBox alignItems="Center" style={{ marginBottom: '2rem', gap: '1rem' }}>
        <Button icon="navigation-left-arrow" onClick={() => navigate(-1)}>
          Back
        </Button>
        <h1>Create Coverage</h1>
      </FlexBox>

      {loadingAccumulations ? (
        <FlexBox justifyContent="Center" alignItems="Center" style={{ height: '200px' }}>
          <BusyIndicator active />
        </FlexBox>
      ) : (
        <Card header={<CardHeader titleText="Coverage Details" />}>
          <div style={{ padding: '2rem' }}>
            {error && (
              <MessageStrip design="Negative" style={{ marginBottom: '1rem' }}>
                {error}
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
                <Label>Class of Business *</Label>
                <Select
                  onChange={(e: any) => setClassOfBusiness(e.detail.selectedOption.value)}
                  style={{ width: '100%' }}
                >
                  {Object.values(ClassOfBusiness).map((cls) => (
                    <Option key={cls} value={cls} selected={cls === classOfBusiness}>
                      {cls}
                    </Option>
                  ))}
                </Select>
              </FormItem>

              <FormItem>
                <Label>Accumulation *</Label>
                <Select
                  onChange={(e: any) => setAccumulationId(Number(e.detail.selectedOption.value))}
                  style={{ width: '100%' }}
                >
                  <Option value="">Select an accumulation</Option>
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
                <Button onClick={() => navigate(-1)}>Cancel</Button>
                <Button design="Emphasized" onClick={handleSubmit} disabled={loading}>
                  {loading ? 'Creating...' : 'Create'}
                </Button>
              </FlexBox>
            </Form>
          </div>
        </Card>
      )}
    </div>
  )
}

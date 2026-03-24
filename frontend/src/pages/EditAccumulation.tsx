import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Form,
  FormItem,
  Label,
  Input,
  Select,
  Option,
  TextArea,
  Button,
  FlexBox,
  Card,
  CardHeader,
  MessageStrip,
  BusyIndicator
} from '@ui5/webcomponents-react'
import '@ui5/webcomponents-icons/dist/navigation-left-arrow.js'
import { accumulationsApi } from 'services/api'
import { ClassOfBusiness, AccumulationStatus } from 'types'

export const EditAccumulation = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [classOfBusiness, setClassOfBusiness] = useState<ClassOfBusiness>(ClassOfBusiness.FIRE)
  const [status, setStatus] = useState<AccumulationStatus>(AccumulationStatus.DRAFT)
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)

  useEffect(() => {
    if (id) {
      accumulationsApi.getById(Number(id))
        .then((data) => {
          setName(data.name)
          setClassOfBusiness(data.classOfBusiness)
          setStatus(data.status)
          setDescription(data.description || '')
        })
        .catch(() => setError('Failed to load accumulation'))
        .finally(() => setInitialLoading(false))
    }
  }, [id])

  const handleSubmit = async () => {
    if (!name.trim()) {
      setError('Name is required')
      return
    }

    try {
      setLoading(true)
      setError('')
      const updated = await accumulationsApi.update(Number(id), {
        name: name.trim(),
        classOfBusiness,
        status,
        description: description.trim() || undefined
      })
      setSuccess(`Accumulation "${updated.name}" updated successfully!`)
      setTimeout(() => navigate(`/accumulations/${id}`, { state: { refresh: Date.now() } }), 1500)
    } catch (err: any) {
      setError(err.message || 'Failed to update accumulation')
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

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <FlexBox alignItems="Center" style={{ marginBottom: '2rem', gap: '1rem' }}>
        <Button icon="navigation-left-arrow" onClick={() => navigate(`/accumulations/${id}`)}>
          Back
        </Button>
        <h1>Edit Accumulation</h1>
      </FlexBox>

      <Card header={<CardHeader titleText="Accumulation Details" />}>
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
              <Label>Status *</Label>
              <Select
                onChange={(e: any) => setStatus(e.detail.selectedOption.value)}
                style={{ width: '100%' }}
              >
                {Object.values(AccumulationStatus).map((st) => (
                  <Option key={st} value={st} selected={st === status}>
                    {st}
                  </Option>
                ))}
              </Select>
            </FormItem>

            <FormItem>
              <Label>Description</Label>
              <TextArea
                value={description}
                onInput={(e: any) => setDescription(e.target.value)}
                rows={4}
                style={{ width: '100%' }}
              />
            </FormItem>

            <FlexBox justifyContent="End" style={{ gap: '0.5rem', marginTop: '1rem' }}>
              <Button onClick={() => navigate(`/accumulations/${id}`)}>Cancel</Button>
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

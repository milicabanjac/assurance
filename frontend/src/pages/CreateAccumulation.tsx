import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
  MessageStrip
} from '@ui5/webcomponents-react'
import '@ui5/webcomponents-icons/dist/navigation-left-arrow.js'
import { accumulationsApi } from 'services/api'
import { ClassOfBusiness, AccumulationStatus } from 'types'

export const CreateAccumulation = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [classOfBusiness, setClassOfBusiness] = useState<ClassOfBusiness>(ClassOfBusiness.FIRE)
  const [status, setStatus] = useState<AccumulationStatus>(AccumulationStatus.DRAFT)
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!name.trim()) {
      setError('Name is required')
      return
    }

    try {
      setLoading(true)
      setError('')
      console.log('Creating accumulation:', { name: name.trim(), classOfBusiness, status, description: description.trim() || undefined })
      
      const created = await accumulationsApi.create({
        name: name.trim(),
        classOfBusiness,
        status,
        description: description.trim() || undefined
      })
      
      console.log('Accumulation created successfully:', created)
      setSuccess(`Accumulation "${created.name}" created successfully!`)
      setTimeout(() => navigate('/accumulations', { state: { refresh: Date.now() } }), 1500)
    } catch (err: any) {
      console.error('Error creating accumulation:', err)
      setError(err.message || 'Failed to create accumulation')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <FlexBox alignItems="Center" style={{ marginBottom: '2rem', gap: '1rem' }}>
        <Button icon="navigation-left-arrow" onClick={() => navigate('/accumulations')}>
          Back
        </Button>
        <h1>Create Accumulation</h1>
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
              <Button onClick={() => navigate('/accumulations')}>Cancel</Button>
              <Button design="Emphasized" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Creating...' : 'Create'}
              </Button>
            </FlexBox>
          </Form>
        </div>
      </Card>
    </div>
  )
}

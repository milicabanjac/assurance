import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  AnalyticalTable,
  Button,
  FlexBox,
  BusyIndicator,
  Dialog,
  Bar,
  Label,
  Tag,
  Card,
  CardHeader,
  DynamicPage,
  DynamicPageTitle,
  DynamicPageHeader,
  Title,
  IllustratedMessage
} from '@ui5/webcomponents-react'
import '@ui5/webcomponents-icons/dist/add.js'
import '@ui5/webcomponents-icons/dist/delete.js'
import '@ui5/webcomponents-icons/dist/edit.js'
import '@ui5/webcomponents-icons/dist/navigation-left-arrow.js'
import '@ui5/webcomponents-fiori/dist/illustrations/UnableToLoad.js'
import { accumulationsApi, coveragesApi } from 'services/api'
import { Accumulation } from 'types'
import { getStatusColorScheme } from 'utils/statusUtils'

export const AccumulationDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [accumulation, setAccumulation] = useState<Accumulation | null>(null)
  const [loading, setLoading] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteCoverageId, setDeleteCoverageId] = useState<number | null>(null)
  const [deleteAccumDialogOpen, setDeleteAccumDialogOpen] = useState(false)

  useEffect(() => {
    if (id) {
      loadAccumulation(Number(id))
    }
  }, [id])

  const loadAccumulation = async (accId: number) => {
    try {
      setLoading(true)
      const data = await accumulationsApi.getById(accId)
      setAccumulation(data)
    } catch (error) {
      console.error('Failed to load accumulation:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCoverage = async () => {
    if (!deleteCoverageId || !id) return
    try {
      await coveragesApi.delete(deleteCoverageId)
      setDeleteDialogOpen(false)
      setDeleteCoverageId(null)
      loadAccumulation(Number(id))
    } catch (error) {
      console.error('Failed to delete coverage:', error)
      alert('Failed to delete coverage')
    }
  }

  const handleDeleteAccumulation = async () => {
    if (!id) return
    try {
      await accumulationsApi.delete(Number(id))
      setDeleteAccumDialogOpen(false)
      navigate('/accumulations', { state: { refresh: Date.now() } })
    } catch (error) {
      console.error('Failed to delete accumulation:', error)
      alert('Failed to delete accumulation')
    }
  }

  if (loading) {
    return (
      <FlexBox justifyContent="Center" alignItems="Center" style={{ height: '100%' }}>
        <BusyIndicator active />
      </FlexBox>
    )
  }

  if (!accumulation) {
    return (
      <FlexBox justifyContent="Center" alignItems="Center" style={{ height: '100%' }}>
        <IllustratedMessage
          name="UnableToLoad"
          titleText="Accumulation Not Found"
          subtitleText="The requested accumulation could not be loaded."
        />
      </FlexBox>
    )
  }

  const columns = [
    { Header: 'ID', accessor: 'id', width: 80 },
    { Header: 'Name', accessor: 'name' },
    {
      Header: 'Sum Insured',
      accessor: 'sumInsured',
      Cell: (instance: any) => `$${instance.value.toFixed(2)}`
    },
    { Header: 'Class of Business', accessor: 'classOfBusiness' },
    {
      Header: 'Actions',
      accessor: 'actions',
      Cell: ({ row }: any) => (
        <FlexBox style={{ gap: '0.5rem' }}>
          <Button
            icon="edit"
            design="Transparent"
            onClick={() => navigate(`/coverages/${row.original.id}`)}
          />
          <Button
            icon="delete"
            design="Transparent"
            onClick={() => {
              setDeleteCoverageId(row.original.id)
              setDeleteDialogOpen(true)
            }}
          />
        </FlexBox>
      )
    }
  ]

  return (
    <>
      <DynamicPage
        titleArea={
          <DynamicPageTitle
            heading={<Title>{accumulation.name}</Title>}
            navigationBar={
              <FlexBox style={{ gap: '0.5rem' }} justifyContent="End">
                <Button icon="navigation-left-arrow" onClick={() => navigate('/accumulations')}>
                  Back
                </Button>
                <Button icon="edit" onClick={() => navigate(`/accumulations/${id}/edit`)}>
                  Edit
                </Button>
                <Button icon="delete" design="Negative" onClick={() => setDeleteAccumDialogOpen(true)}>
                  Delete
                </Button>
                <Button icon="add" onClick={() => navigate('/coverages/new', { state: { accumulationId: accumulation.id } })}>
                  Add Coverage
                </Button>
              </FlexBox>
            }
          />
        }
        headerArea={
          <DynamicPageHeader>
            <FlexBox wrap="Wrap" style={{ gap: '2rem', alignItems: 'flex-start' }}>
              <div>
                <Label>Status</Label>
                <div style={{ marginTop: '0.25rem' }}>
                  <Tag colorScheme={getStatusColorScheme(accumulation.status)}>{accumulation.status}</Tag>
                </div>
              </div>
              <div>
                <Label>Class of Business</Label>
                <div style={{ fontWeight: 'bold', marginTop: '0.25rem' }}>{accumulation.classOfBusiness}</div>
              </div>
              <div>
                <Label>Number of Coverages</Label>
                <div style={{ fontWeight: 'bold', marginTop: '0.25rem' }}>{accumulation.coverages?.length || 0}</div>
              </div>
              {accumulation.description && (
                <div>
                  <Label>Description</Label>
                  <div style={{ marginTop: '0.25rem' }}>{accumulation.description}</div>
                </div>
              )}
            </FlexBox>
          </DynamicPageHeader>
        }
      >
        <div style={{ padding: '1rem' }}>
          <Card header={<CardHeader titleText="Coverages" />}>
            <div style={{ padding: '1rem' }}>
              {accumulation.coverages && accumulation.coverages.length > 0 ? (
                <AnalyticalTable
                  data={accumulation.coverages}
                  columns={columns}
                  minRows={5}
                />
              ) : (
                <div style={{ padding: '2rem', textAlign: 'center', background: '#f5f5f5', borderRadius: '4px' }}>
                  No coverages yet. Click "Add Coverage" to create one.
                </div>
              )}
            </div>
          </Card>
        </div>
      </DynamicPage>

      <Dialog
        open={deleteDialogOpen}
        headerText="Confirm Deletion"
        footer={
          <Bar
            endContent={
              <>
                <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                <Button design="Negative" onClick={handleDeleteCoverage}>
                  Delete
                </Button>
              </>
            }
          />
        }
      >
        Are you sure you want to delete this coverage?
      </Dialog>

      <Dialog
        open={deleteAccumDialogOpen}
        headerText="Confirm Deletion"
        footer={
          <Bar
            endContent={
              <>
                <Button onClick={() => setDeleteAccumDialogOpen(false)}>Cancel</Button>
                <Button design="Negative" onClick={handleDeleteAccumulation}>
                  Delete
                </Button>
              </>
            }
          />
        }
      >
        Are you sure you want to delete accumulation "{accumulation.name}"? This will also delete all its coverages.
      </Dialog>
    </>
  )
}

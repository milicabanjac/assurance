import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  AnalyticalTable,
  Button,
  Input,
  Select,
  Option,
  FlexBox,
  BusyIndicator,
  IllustratedMessage,
  Tag,
  Dialog,
  Bar
} from '@ui5/webcomponents-react'
import '@ui5/webcomponents-icons/dist/add.js'
import '@ui5/webcomponents-icons/dist/delete.js'
import '@ui5/webcomponents-icons/dist/edit.js'
import '@ui5/webcomponents-icons/dist/detail-view.js'
import '@ui5/webcomponents-fiori/dist/illustrations/NoData.js'
import { accumulationsApi } from 'services/api'
import { Accumulation, ClassOfBusiness, AccumulationStatus } from 'types'
import { getStatusColorScheme } from 'utils/statusUtils'

export const AccumulationsList = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [accumulations, setAccumulations] = useState<Accumulation[]>([])
  const [loading, setLoading] = useState(true)
  const [totalElements, setTotalElements] = useState(0)
  const [page, setPage] = useState(0)
  const pageSize = 10
  const [nameFilter, setNameFilter] = useState('')
  const [classFilter, setClassFilter] = useState<ClassOfBusiness | ''>('')
  const [statusFilter, setStatusFilter] = useState<AccumulationStatus | ''>('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState('id')
  const [sortDirection, setSortDirection] = useState<'ASC' | 'DESC'>('ASC')
  const [searchTrigger, setSearchTrigger] = useState(0)

  useEffect(() => {
    loadAccumulations()
  }, [page, pageSize, classFilter, statusFilter, sortBy, sortDirection, searchTrigger])

  // Refresh when navigating back after creating/updating
  useEffect(() => {
    if (location.state?.refresh) {
      loadAccumulations()
    }
  }, [location.state])

  const loadAccumulations = async () => {
    try {
      setLoading(true)
      const response = await accumulationsApi.search({
        name: nameFilter || undefined,
        classOfBusiness: classFilter || undefined,
        status: statusFilter || undefined,
        page,
        size: pageSize,
        sortBy,
        sortDirection
      })
      setAccumulations(response.content)
      setTotalElements(response.totalElements)
    } catch (error) {
      console.error('Failed to load accumulations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    setPage(0)
    setSearchTrigger(t => t + 1)
  }

  const handleDelete = async () => {
    if (!selectedId) return
    try {
      await accumulationsApi.delete(selectedId)
      setDeleteDialogOpen(false)
      setSelectedId(null)
      loadAccumulations()
    } catch (error) {
      console.error('Failed to delete accumulation:', error)
      alert('Failed to delete accumulation')
    }
  }

  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      width: 80
    },
    {
      Header: 'Name',
      accessor: 'name'
    },
    {
      Header: 'Class of Business',
      accessor: 'classOfBusiness'
    },
    {
      Header: 'Status',
      accessor: 'status',
      Cell: (instance: any) => (
        <Tag colorScheme={getStatusColorScheme(instance.value)}>{instance.value}</Tag>
      )
    },
    {
      Header: 'Coverage Count',
      accessor: 'coverageCount',
      width: 150
    },
    {
      Header: 'Min Sum Insured',
      accessor: 'minSumInsured',
      Cell: (instance: any) => 
        instance.value != null ? `$${instance.value.toFixed(2)}` : '-'
    },
    {
      Header: 'Actions',
      accessor: 'actions',
      disableSortBy: true,
      Cell: ({ row }: any) => (
        <FlexBox style={{ gap: '0.5rem' }}>
          <Button
            icon="detail-view"
            design="Transparent"
            onClick={() => navigate(`/accumulations/${row.original.id}`)}
          />
          <Button
            icon="edit"
            design="Transparent"
            onClick={() => navigate(`/accumulations/${row.original.id}/edit`)}
          />
          <Button
            icon="delete"
            design="Transparent"
            onClick={() => {
              setSelectedId(row.original.id)
              setDeleteDialogOpen(true)
            }}
          />
        </FlexBox>
      )
    }
  ]

  if (loading && accumulations.length === 0) {
    return (
      <FlexBox justifyContent="Center" alignItems="Center" style={{ height: '100%' }}>
        <BusyIndicator active />
      </FlexBox>
    )
  }

  return (
    <div style={{ padding: '2rem' }}>
      <FlexBox justifyContent="SpaceBetween" alignItems="Center" style={{ marginBottom: '2rem' }}>
        <h1>Accumulations</h1>
        <Button icon="add" onClick={() => navigate('/accumulations/new')}>
          Create Accumulation
        </Button>
      </FlexBox>

      <FlexBox wrap="Wrap" style={{ gap: '1rem', marginBottom: '1rem' }}>
        <Input
          placeholder="Search by name"
          value={nameFilter}
          onInput={(e: any) => setNameFilter(e.target.value)}
          style={{ width: '250px' }}
        />
        <Select
          onChange={(e: any) => setClassFilter(e.detail.selectedOption.value)}
          style={{ width: '200px' }}
        >
          <Option value="" selected={classFilter === ''}>All Classes</Option>
          {Object.values(ClassOfBusiness).map((cls) => (
            <Option key={cls} value={cls} selected={classFilter === cls}>
              {cls}
            </Option>
          ))}
        </Select>
        <Select
          onChange={(e: any) => setStatusFilter(e.detail.selectedOption.value)}
          style={{ width: '200px' }}
        >
          <Option value="" selected={statusFilter === ''}>All Statuses</Option>
          {Object.values(AccumulationStatus).map((status) => (
            <Option key={status} value={status} selected={statusFilter === status}>
              {status}
            </Option>
          ))}
        </Select>
        <Button onClick={handleSearch}>Search</Button>
        <Select
          onChange={(e: any) => { setSortBy(e.detail.selectedOption.value); setPage(0) }}
          style={{ width: '180px' }}
        >
          <Option value="id" selected={sortBy === 'id'}>Sort: ID</Option>
          <Option value="name" selected={sortBy === 'name'}>Sort: Name</Option>
          <Option value="classOfBusiness" selected={sortBy === 'classOfBusiness'}>Sort: Class</Option>
          <Option value="status" selected={sortBy === 'status'}>Sort: Status</Option>
        </Select>
        <Select
          onChange={(e: any) => { setSortDirection(e.detail.selectedOption.value); setPage(0) }}
          style={{ width: '150px' }}
        >
          <Option value="ASC" selected={sortDirection === 'ASC'}>&#8593; Ascending</Option>
          <Option value="DESC" selected={sortDirection === 'DESC'}>&#8595; Descending</Option>
        </Select>
      </FlexBox>

      {accumulations.length === 0 ? (
        <IllustratedMessage name="NoData" titleText="No Accumulations" />
      ) : (
        <AnalyticalTable
          data={accumulations}
          columns={columns}
          minRows={5}
          visibleRows={pageSize}
          loading={loading}
        />
      )}

      <Bar
        design="FloatingFooter"
        endContent={
          <FlexBox alignItems="Center" style={{ gap: '1rem' }}>
            <span>
              Page {page + 1} of {Math.ceil(totalElements / pageSize) || 1}
            </span>
            <Button
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
            <Button
              disabled={page >= Math.ceil(totalElements / pageSize) - 1}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </FlexBox>
        }
      />

      <Dialog
        open={deleteDialogOpen}
        headerText="Confirm Deletion"
        footer={
          <Bar
            endContent={
              <>
                <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                <Button design="Negative" onClick={handleDelete}>
                  Delete
                </Button>
              </>
            }
          />
        }
      >
        Are you sure you want to delete this accumulation? All associated coverages will also be deleted.
      </Dialog>
    </div>
  )
}

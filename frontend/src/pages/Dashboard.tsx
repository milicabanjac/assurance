import { useEffect, useState } from 'react'
import { BusyIndicator, Card, CardHeader, FlexBox, MessageStrip } from '@ui5/webcomponents-react'
import { BarChart, LineChart } from '@ui5/webcomponents-react-charts'
import { analyticsApi } from 'services/api'
import { StatusAverage, DailyCount } from 'types'

export const Dashboard = () => {
  const [loading, setLoading] = useState(true)
  const [statusData, setStatusData] = useState<StatusAverage[]>([])
  const [dailyData, setDailyData] = useState<DailyCount[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      setError('')
      const [status, daily] = await Promise.all([
        analyticsApi.getAverageSumByStatus(),
        analyticsApi.getDailyAccumulationCounts()
      ])
      setStatusData(status)
      setDailyData(daily)
    } catch (err) {
      console.error('Failed to load analytics data:', err)
      setError('Failed to load dashboard data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <FlexBox justifyContent="Center" alignItems="Center" style={{ height: '100%' }}>
        <BusyIndicator active />
      </FlexBox>
    )
  }

  const barDataset = statusData.map((item) => ({
    name: item.status,
    value: item.averageSumInsured || 0
  }))

  const lineDataset = dailyData.map((item) => ({
    name: item.date,
    count: item.count
  }))

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem' }}>Dashboard</h1>

      {error && (
        <MessageStrip design="Negative" style={{ marginBottom: '1.5rem' }}>
          {error}
        </MessageStrip>
      )}
      
      <FlexBox wrap="Wrap" style={{ gap: '2rem' }}>
        <Card
          header={<CardHeader titleText="Average Sum Insured by Status" />}
          style={{ width: '600px', minHeight: '400px' }}
        >
          {barDataset.length > 0 ? (
            <BarChart
              dataset={barDataset}
              dimensions={[{ accessor: 'name' }]}
              measures={[{ accessor: 'value', label: 'Average Sum Insured' }]}
              style={{ width: '100%', height: '350px' }}
              chartConfig={{ margin: { left: 40 } }}
            />
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center' }}>No data available</div>
          )}
        </Card>

        <Card
          header={<CardHeader titleText="Daily Accumulation Counts" />}
          style={{ width: '600px', minHeight: '400px' }}
        >
          {lineDataset.length > 0 ? (
            <LineChart
              dataset={lineDataset}
              dimensions={[{ accessor: 'name' }]}
              measures={[{ accessor: 'count', label: 'Count' }]}
              style={{ width: '100%', height: '350px' }}
              chartConfig={{
                margin: { left: 30 },
                yAxisConfig: { allowDecimals: false }
              }}
            />
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center' }}>No data available</div>
          )}
        </Card>
      </FlexBox>
    </div>
  )
}

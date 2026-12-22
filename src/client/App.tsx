import { Alert, Badge, Container, Group, Text, Title } from '@mantine/core'
import { useEffect, useState } from 'react'
import type { HealthResponse } from '../shared/api.ts'

type ServerStatus = 'checking' | 'ok' | 'unreachable'

function App() {
  const [serverStatus, setServerStatus] = useState<ServerStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/health', { signal: controller.signal })
      .then((res) => res.json() as Promise<HealthResponse>)
      .then((body) =>
        setServerStatus(body.status === 'ok' ? 'ok' : 'unreachable'),
      )
      .catch(() => {
        if (!controller.signal.aborted) setServerStatus('unreachable')
      })

    return () => controller.abort()
  }, [])

  return (
    <Container size="sm" py="xl">
      <Group justify="space-between" align="center">
        <Title order={1}>Forager App</Title>
        <Badge color={serverStatus === 'ok' ? 'green' : 'gray'}>
          Server: {serverStatus}
        </Badge>
      </Group>
      <Text c="dimmed" mt="xs">
        Forage through your baby's data. An unofficial explorer for Huckleberry
        app exports.
      </Text>
      <Alert color="yellow" mt="xl" title="Please note">
        Not affiliated with Huckleberry. Not medical advice: insights and AI
        answers are for information only. Talk to a health professional about
        any concerns.
      </Alert>
    </Container>
  )
}

export default App

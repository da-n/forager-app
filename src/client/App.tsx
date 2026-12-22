import { Alert, Container, Text, Title } from '@mantine/core'

function App() {
  return (
    <Container size="sm" py="xl">
      <Title order={1}>Forager App</Title>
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

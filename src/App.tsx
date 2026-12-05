import {
  AppBar,
  Box,
  Card,
  CardContent,
  Container,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'

const tools = [
  {
    name: 'Project 1',
    description: 'About Project1',
  },
 {
    name: 'Project 2',
    description: 'About Project2',
  },
]

function App() {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6" component="span">
              RJ
            </Typography>
          </Toolbar>
        </Container>
      </AppBar>

      <Container component="main" maxWidth="lg" sx={{ py: { xs: 7, md: 12 } }}>
        <Stack spacing={3} sx={{ mb: 8, alignItems: 'flex-start' }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{ maxWidth: 760, fontSize: { xs: '2.75rem', md: '4.5rem' } }}
          >
            Hi Rajesh
          </Typography>
        </Stack>

        <Box
          aria-label="Included tools"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {tools.map((tool) => (
            <Card key={tool.name} variant="outlined">
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" component="h2" gutterBottom>
                  {tool.name}
                </Typography>
                <Typography color="text.secondary">
                  {tool.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default App

import { Container } from '@mui/material';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Orders from './pages/Orders';
import MyAppBar from './components/MyAppBar';

export default function App() {
  return (
    <>
      <MyAppBar />
      <Container sx={{ mt: 3 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </Container>
    </>
  )
}
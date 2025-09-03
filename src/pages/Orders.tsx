import { useEffect, useState } from 'react';
import axios from '../services/axios';
import type { Order } from '../interfaces/Order';
import { Box, Button, Card, CardActions, CardContent, CardHeader, Chip, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import { friendlyDate } from '../helpers/date';
import { nextStatus } from '../helpers/stateTransition';
import Loader from '../components/Loader';
import { sleep } from '../helpers/sleep';

export default function Orders() {
  const [loading, setLoading] = useState<boolean>(false);
  const [orders, setOrders] = useState<Order[]>([]);

  const listOrders = async () => {
    setLoading(true);
    await sleep(1); // suavizado para poder apreciar el loader

    try {
      const response = await axios.get<Order[]>('/orders');
      const newOrders: Order[] = response.data;
      setOrders(newOrders);
    } catch (error) {
      alert('No se pudieron recuperar las órdenes.');
    }

    setLoading(false);
  };

  const changeState = async (order: Order) => {
    const newStatus: string|undefined = nextStatus[order.estado];
    if (!newStatus) {
      alert('El pedido ya no puede cambiar de estado.');
      return;
    }

    setLoading(true);
    await sleep(2); // suavizado para poder apreciar el loader

    try {
      order.estado = newStatus;
      const response = await axios.put(`/orders/${order.id}`, order);
      if (!response.data) alert('La orden no se pudo actualizar.');
    } catch (error) {
      alert('No se pudo actualizar el esado de la órden.');
    }
    setLoading(false);
  };

  useEffect(() => {
    listOrders();
  }, []);

  return (
    <>
      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="center"
      >
        {
          orders.map((order) => (
            <Box key={order.id} sx={{ width: { xs: "100%", sm: "50%", md: "25%" }, p: 1 }}>
              <Card>
                <CardHeader
                  title={`ORDEN #${order.id}`}
                  subheader={
                    <Box>
                      <Typography variant="body2">
                        Cliente: {order.cliente}
                      </Typography>
                      <Typography variant="body2">
                        Tipo: {order.tipo}
                      </Typography>
                    </Box>
                  }
                  action={
                    <Chip
                      label={order.estado}
                      color="warning"
                      size="small"
                    />
                  }
                  sx={{ background: '#fff3cd' }}
                />
                <CardContent>
                  <List>
                    {
                      order.productos.map(({ nombre, cantidad }) => (
                        <ListItem key={nombre} sx={{ py: 0 }}>
                          <ListItemText primary={`${cantidad} x ${nombre}`} />
                        </ListItem>
                      ))
                    }
                  </List>

                  {
                    order.estado !== 'Listo'
                      ? <Button onClick={() => changeState(order)} variant="contained" color="warning" fullWidth>Cambiar</Button>
                      : null
                  }
                </CardContent>
                <CardActions>
                  <Typography fontSize="small">Creado: {friendlyDate(order.hora)}</Typography>
                </CardActions>
              </Card>
            </Box>
          ))
        }
      </Stack>
      <Loader loading={loading} />
    </>
  );
}
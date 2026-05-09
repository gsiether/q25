import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { port, url } from './config.json';
import { deliveryNotification } from './delivr';

const PORT: number = parseInt(process.env.PORT || port);
const HOST: string = process.env.IP || '127.0.0.1';
const app = express();
app.use(cors());
app.use(json());
app.use(morgan('dev'));

app.post('/delivr/notify', (req: Request, res: Response) => {
  const { customer, event } = req.body;
  const result = deliveryNotification(customer, event);
  res.json(result);
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Express Server started and awaiting requests at the URL: '${url}:${PORT}'`);
});

process.on('SIGINT', () => {
  server.close(() => {
    console.log('Shutting down server gracefully.');
    process.exit();
  });
});

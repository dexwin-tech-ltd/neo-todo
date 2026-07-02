import { buildServer } from './app';

  (async () => {
    const app = await buildServer();
    await app.listen({ port: 4000, host: '0.0.0.0' });
    console.log('Server listening on 4000');
  })();
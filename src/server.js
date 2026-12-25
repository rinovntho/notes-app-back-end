const Hapi = require('@hapi/hapi');
const routes = require('./routes');

const createServer = () => {
  const server = Hapi.server({
    port: process.env.PORT || 5000,
    host: process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0',
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  server.route(routes);
  return server;
};

const start = async () => {
  const server = createServer();
  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

if (require.main === module) {
  start();
}

module.exports = createServer;

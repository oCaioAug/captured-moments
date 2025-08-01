import fastify from 'fastify';

const app = fastify({ logger: true });

const start = async () => {
  app.get('/backend', async (request, reply) => {
    reply.status(200).send({ message: "Hello from the backend!" });
  })

  app.listen({ port: 8000}, () => {
    console.log('Server is running on port 8000');
  })
}

start().catch(err => {
  app.log.error(err);
});
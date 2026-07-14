const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur démarré : http://localhost:${PORT}`);
  console.log(`Endpoint à tester : GET http://localhost:${PORT}/api/bonjour`);
});

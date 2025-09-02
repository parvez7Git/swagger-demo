const express = require('express');
const app = express();
const fs = require('fs');
const yaml = require('js-yaml');
const port = 3000;
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');

const swaggerYaml = yaml.dump(swaggerDocument); // Convert JSON to YAML

fs.writeFileSync('./swagger_output.yaml', swaggerYaml, 'utf8'); // Save as YAML

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Middleware to parse JSON bodies
app.use(express.json());

// Sample route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/test', (req, res) => {
  res.send('Testing Hello World!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  console.log(`Swagger UI is available at http://localhost:${port}/api-docs`);
});
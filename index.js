require('dotenv').config();
const express = require('express');
const { configureCors } = require('./config/corsConfig');
const { createBasicRateLimiter } = require('./middleware/rateLimiting');
const { requestLogger, addTimeStamp } = require('./middleware/customMiddleware');
const { globalErrorhandler } = require('./middleware/errorHandler');
const mainRoutes = require('./routes/mainRoute');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3000
require("./config/swagger")(app);

app.use(requestLogger);
app.use(addTimeStamp);

app.use(configureCors());
app.use(createBasicRateLimiter(50, 15 * 60 * 1000));
app.use(express.json());
app.use(bodyParser.urlencoded())
app.use(mainRoutes);

app.use(globalErrorhandler);

app.listen(port, () => {
    console.log(`APi Listen port => ${port}`);
});
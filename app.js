const express = require('express');
const app = express();
const logger = require('./middlewares/logger');
const userRoutes = require('./routes/userRoutes');
const articleRoutes = require('./routes/articleRoutes');

app.use(express.json());


app.get('/', logger, (req, res) => {
    res.send('Get root route');
});

app.use('/users', userRoutes);
app.use('/articles', articleRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
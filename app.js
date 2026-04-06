const express = require('express');
const app = express();

app.use(express.json());
app.set('view engine', 'ejs');

const itemsRoutes = require('./routes/items.routes');
const usersRoutes = require('./routes/users.routes');

app.use('/items', itemsRoutes);
app.use('/usuarios', usersRoutes);

app.get('/', (req, res) => {
    res.render('index');
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));

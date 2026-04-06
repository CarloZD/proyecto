const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

exports.getUsers = async (req, res) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    let users = await response.json();

    if (req.query.city) {
        users = users.filter(u => u.address.city.toLowerCase() === req.query.city.toLowerCase());
    }

    if (req.query.simple === 'true') {
        users = users.map(u => ({
            nombre: u.name,
            email: u.email
        }));
    }

    res.json(users);
};
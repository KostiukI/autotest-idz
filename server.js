const express = require('express');

const app = express();

const breeds = {
    akita: [],
    hound: ['afghan', 'basset', 'blood'],
};

app.get('/api/breeds', (req, res) => {
    res.json({ status: 'success', message: Object.keys(breeds) });
});

app.get('/api/breed/:name/images', (req, res) => {
    const list = breeds[req.params.name.toLowerCase()];
    if (!list) {
        return res.status(404)
            .json({ status: 'error', message: 'Breed not found' });
    }
    res.json({ status: 'success', message: list });
});

const PORT = 3000;
app.listen(PORT, () =>
    console.log(`Express app on http://localhost:${PORT}`));

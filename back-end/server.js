
const app = require('./index');

const PORT = process.env.PORT || 7055;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

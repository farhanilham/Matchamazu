const app = require('./app');
const db = require('./db');

const PORT = process.env.PORT || 3000;

db.connect((err) => {
    if (err) {
        console.error('Koneksi database gagal:', err.message);
        return;
    }

    console.log('MySQL berhasil terhubung ke Matchamazu!');

    app.listen(PORT, () => {
        console.log(`Backend Matchamazu berjalan di http://localhost:${PORT}`);
    });
});
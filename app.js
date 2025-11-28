import express from 'express';
import userRoutes from './routes/UserRoutes.js'
import cors from 'cors'
import morgan from 'morgan';
const app = express();
app.use(cors())
app.use(express.static("public"))
app.use(express.json())
app.use(morgan('dev'))



app.get('/', (req, res) => {
    res.status(200).json({ msg: 'Healthy route' });
});

app.use('/api',userRoutes);


app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});

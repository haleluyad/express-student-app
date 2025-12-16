import express from 'express';
const app = express();
const PORT = 3000;

app.get('/home', (req, res) => {
    res.send('<h1 style="color: green;">Welcome</h1>');
});

app.get('/about', (req, res) => {
    res.type('text').send('This is the about page');
});

app.get('/students/:studentId', (req, res) => {
    const { studentId } = req.params;
    const { department } = req.query;

    const studentDetails = {
        studentId: studentId,
        department: department || 'Not specified'
    };

    res.json(studentDetails);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
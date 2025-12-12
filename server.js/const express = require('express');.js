const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// Giả lập Database (Lưu trong RAM để đơn giản hóa bài tập)
let students = [
    { id: 1, name: 'Nguyen Van A', age: 20 },
    { id: 2, name: 'Tran Thi B', age: 21 }
];

// Trang chủ: Hiển thị danh sách SV
app.get('/', (req, res) => {
    res.render('index', { students: students });
});

// Thêm sinh viên mới
app.post('/add', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age
    };
    students.push(newStudent);
    res.redirect('/');
});

app.listen(port, () => {
    console.log(`App running on port ${port}`);
});
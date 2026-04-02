import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [about, setAbout] = useState(null);

const API_URL = '/api';   // sau này sẽ đổi thành biến môi trường

  // Lấy danh sách Todo
  useEffect(() => {
    axios.get(`${API_URL}/api/todos`)
      .then(res => setTodos(res.data))
      .catch(err => console.error(err));

    // Lấy thông tin About
    axios.get(`${API_URL}/about`)
      .then(res => setAbout(res.data))
      .catch(err => console.error(err));
  }, []);

  // Thêm Todo mới
  const addTodo = () => {
    if (!newTodo.trim()) return;
    axios.post(`${API_URL}/api/todos`, { title: newTodo })
      .then(res => {
        setTodos([res.data, ...todos]);
        setNewTodo('');
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>DevOps Mini Project</h1>

      {/* Thông tin sinh viên */}
      {about && (
        <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
          <h2>Thông tin sinh viên</h2>
          <p><strong>Họ tên:</strong> {about.name}</p>
          <p><strong>Mã số SV:</strong> {about.studentId}</p>
          <p><strong>Lớp:</strong> {about.class}</p>
        </div>
      )}

      {/* Health Check */}
      <div style={{ marginBottom: '20px' }}>
        <a href="http://localhost:5000/health" target="_blank">
          Kiểm tra Health Check
        </a>
      </div>
      <div style={{ marginBottom: '20px' }}>
        <a href="http://localhost:5000/about" target="_blank">
          Kiểm tra About Check
        </a>
      </div>

      {/* Form thêm Todo */}
      <div>
        <h2>Thêm công việc mới</h2>
        <input 
          type="text" 
          value={newTodo} 
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Nhập công việc..."
          style={{ padding: '8px', width: '300px' }}
        />
        <button onClick={addTodo} style={{ padding: '8px 16px', marginLeft: '10px' }}>
          Thêm
        </button>
      </div>

      {/* Danh sách Todo */}
      <h2>Danh sách công việc ({todos.length})</h2>
      <ul>
        {todos.map(todo => (
          <li key={todo._id} style={{ margin: '8px 0' }}>
            {todo.title} {todo.completed ? '✅' : '⭕'}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
import { useEffect, useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => response.json())
      .then((data) => setMessage(data.status));
  }, []);

  return (
    <div className="p-4">
      <p className="font-bold text-4xl">{message}</p>
      <Button className="caret-amber-700">Click me!</Button>
    </div>
  );
}

export default App;

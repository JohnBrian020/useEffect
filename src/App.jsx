import { useState, useEffect} from 'react';

function App() {
  const [userName, setUserName] = useState("Guest");
  const [userDate, setUserData] = useState(null);

  useEffect(() => {
    document.title = `Welcome ${userName}`;
  }, [userName]);

  return (
    <div>
      <h1>Hello , {userName}!</h1>
      <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)}/>
    </div>
  );
}

export default App;
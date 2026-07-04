const { useState } = require("react");

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const sendDataToSpringBoot = async () => {
    try {
      // Pack the memory into a JSON box and drive it to port 8081
      const response = await axios.post('http://localhost:8081/api/auth/login', {
        username: username,
        password: password
      });

      // If Spring Boot likes the password, it replies with the Token!
      console.log("SUCCESS! Spring Boot says: ", response.data);
      alert("Look at your console! We got the token!");
    } catch (error) {
      console.log("FAILED!", error);
      alert("Something went wrong.")
    }
  }

  return (
    <div style={{ padding: '50px' }}>
      <h1>My First React Connection</h1>

      {/* When you type, update the 'username' memory */}
      <input
        placeholder="Type username..."
        onChange={(eventy) => setUsername(event.target.value)}
      />

      <br /><br />

      {/* When you type, update the 'password' memory */}
      <input
        placeholder="Type password..."
        type="password"
        onChange={(event) => setPassword(event.target.value)}
      />

      <br /><br />

      {/* When clicked, trigger the delivery driver */}
      <button onClick={sendDataToSpringBoot}>
        Send to Java Backend
      </button>

    </div>
  );
}

export default App;
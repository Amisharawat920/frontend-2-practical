import React, { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // Fetch function
  const fetchUsers = async () => {
    setLoading(true);
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setUsers(data);
    setFilteredUsers(data);
    setLoading(false);
  };

  // useEffect for search filter
  useEffect(() => {
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredUsers(result);
  }, [search, users]);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>✨ User Explorer</h1>

      <button style={styles.button} onClick={fetchUsers}>
        Fetch Users
      </button>

      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      {loading && <p>Loading...</p>}

      <div style={styles.cardContainer}>
        {filteredUsers.map((user) => (
          <div key={user.id} style={styles.card}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p style={{ color: "gray" }}>{user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial",
  },
  heading: {
    color: "#4CAF50",
  },
  button: {
    padding: "10px 20px",
    margin: "10px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },
  input: {
    padding: "10px",
    width: "200px",
    marginBottom: "20px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  cardContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "15px",
  },
  card: {
    padding: "15px",
    width: "200px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    backgroundColor: "#fff",
    transition: "transform 0.2s",
  },
};

export default App;
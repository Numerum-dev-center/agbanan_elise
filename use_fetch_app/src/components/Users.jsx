import useFetch from "../hooks/useFetch";

function Users() {
  const {
    data: users,
    loading,
    error
  } = useFetch("https://jsonplaceholder.typicode.com/users");

  if (loading) {
    return <p>Chargement des utilisateurs...</p>;
  }

  if (error) {
    return <p>Erreur : {error}</p>;
  }
  if (!Array.isArray(users)) {
    return <p>Format de données invalide.</p>;
  }
  return (
    <div>
      <h1>Liste des utilisateurs</h1>

      {users.length === 0 ? (
        <p>Aucun utilisateur trouvé.</p>
      ) : (
        users.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        ))
      )}
    </div>


  );
}

export default Users;
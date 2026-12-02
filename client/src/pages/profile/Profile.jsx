import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_URL, authFetch } from "../../api";
export default function Profile() {
  const { id } = useParams(); // Grabs ":id" from the URL
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await authFetch(`${API_URL}/ api/users/${id}`, {
          credentials: "include", // Keep this if you use JWT cookies
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch user");
        }

        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUser();
  }, [id]); // Re-runs if you navigate from /profile/1 to /profile/2

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>{user?.name}</h1>
    </div>
  );
}

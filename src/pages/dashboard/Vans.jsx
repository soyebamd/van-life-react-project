import { Link } from "react-router";

import { useEffect, useState } from "react";

import { fetchData } from "../../api";

export default function VansDashboard() {
  // Vans data

  const [error, setError] = useState(null);

  const [van, setVans] = useState([]);

  const [loading, setloading] = useState(true);

  useEffect(() => {
    async function getAllVans() {
      setloading(true);
      try {
        const data = await fetchData();
        if (!Array.isArray(data)) {
          throw new Error("The vans response did not contain a list.");
        }
        setVans(data); // fill the place holder after importing all data.
      } catch (err) {
        setError(err.message || "There was an error fetching vans.");
      } finally {
        setloading(false);
      }
    }

    getAllVans();
  }, []);

  //console.log(van);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>There was an error: {error}</h1>;
  }

  return (
    <>
      {/* Listed Vans */}
      <section>
        <div>
          <h2>Your listed vans</h2>
        </div>

        <ul>
          {van.length > 0 ? (
            van?.map((van) => (
              <li key={van.id}>
                <article>
                  <Link to={`${van.id}`}>
                    <img src={van.imageUrl} alt={van.name} />

                    <div>
                      <h3>{van.name}</h3>
                      <p>${van.price}/day</p>
                    </div>
                  </Link>
                </article>
              </li>
            ))
          ) : (
            <p>Loading...</p>
          )}
        </ul>
      </section>
    </>
  );
}

import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router";
export default function VansClientDetails() {
  const { id } = useParams();
  const [van, setVan] = useState(null);
  useEffect(() => {
    fetch(`/api/host/vans/${id}`)
      .then((res) => res.json())
      .then((result) => setVan(result.vans));
  }, [id]);

  if (!van) {
    return false;
  }

  const vanDetails = (
    <div>
      {/* Back to all vans */}
      <div>
        <NavLink to="/host/vans"> ← Back to all vans</NavLink>
      </div>

      {/* Van Details Card */}
      <section>
        {/* Van Header */}
        <div>
          <img src={van.imageUrl} alt={van.name} />

          <div>
            <span>{van.type}</span>
            <h1>{van.name}</h1>
            <p>
              <strong>${van.price}</strong>/day
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="text-red-800 gap-6 flex font-bold my-5">
          <NavLink to=".">Details</NavLink>
          <NavLink to="price">Pricing</NavLink>
          <NavLink to="photos">Photos</NavLink>
        </nav>

        <Outlet context={{ van }} />
      </section>
    </div>
  );

  return <>{van ? vanDetails : "loading..."}</>;
}

import "../server.js";
import { useState, useEffect } from "react";
import Btn from "../components/Button";
import PostCard from "../components/PostCard";
import { useSearchParams, NavLink } from "react-router";

export default function Vans() {
  const [searchParams, setSearchParams] = useSearchParams();
  // console.log(searchParams.getAll("type"));

  const type = searchParams.get("type");

  const [list, updatedList] = useState([]);

  useEffect(() => {
    fetch("/api/vans/")
      .then((response) => response.json())
      .then((reuslt) => updatedList(reuslt));
  }, []);

  const postVariable = list.vans;

  const searchFilter = postVariable?.filter((item) => item.type == type);

  // console.log("search filter result", searchFilter);

  const post = type ? searchFilter : postVariable;

  console.log("is post works?", post);

  const getVansList = post?.map((item) => (
    <PostCard
      key={item.id}
      item={item}
      state={{ search: `?${searchParams.toString()} `, type }}
    />
  ));

  return (
    <>
      <div className="px-5">
        <h1 className="text-3xl  mb-8">Explore our van options</h1>
        <ul className="flex flex-wrap gap-4 justify-center">
          <li>
            <NavLink to="?type=simple">Simple</NavLink>
            <Btn
              link="?type=simple"
              variant="simple"
              btnClass=" max-w-[100px]  self-start text-white rounded-md hover:bg-orange3 text-base transition-color duration-400 min-h-8.25"
            >
              Simple
            </Btn>
          </li>

          <li>
            <NavLink to="?type=luxury">Luxury</NavLink>
            <Btn
              link="?type=luxury"
              variant="luxury"
              btnClass=" max-w-[100px]  self-start text-white rounded-md hover:bg-orange3 text-base transition-color duration-400 min-h-8.25"
            >
              Luxury
            </Btn>
          </li>

          <li>
            <NavLink to="?type=rugged">Rugged</NavLink>
            <Btn
              link="?type=rugged"
              variant="rugged"
              btnClass=" max-w-[100px]  self-start text-white rounded-md hover:bg-orange3 text-base transition-color duration-400 min-h-8.25"
            >
              Rugged
            </Btn>
          </li>

          <li>
            <Btn
              variant=""
              btnClass=" max-w-[100px]  self-start text-black rounded-md hover:bg-orange3 text-base transition-color duration-400 min-h-8.25"
            >
              Clear filters
            </Btn>
          </li>
        </ul>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
          {getVansList}
        </section>
      </div>
    </>
  );
}

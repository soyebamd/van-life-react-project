import { useOutletContext } from "react-router";

export default function Details() {
  const { van } = useOutletContext();
  return <>{van.description}</>;
}

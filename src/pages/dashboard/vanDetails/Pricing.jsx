import { useOutletContext } from "react-router";

export default function Pricing() {
  const { van } = useOutletContext();
  return <>${van.price}</>;
}

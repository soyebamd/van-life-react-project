import { useOutletContext } from "react-router";

export default function Photos() {
  const { van } = useOutletContext();
  return (
    <>
      <img src={van.imageUrl} alt={van.name} />
    </>
  );
}

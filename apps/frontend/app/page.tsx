import { toDatysFormat } from "@repo/formats/formatDate";

export default function Home() {
  const date = new Date();
  console.log(toDatysFormat());

  return <div></div>;
}

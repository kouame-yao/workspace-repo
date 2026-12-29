import { toDatysFormat } from "@repo/formats/formatDate";

export default function Home() {
  const date = new Date();
  console.log();

  return <div>{JSON.stringify(toDatysFormat())}</div>;
}

"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [user, setUSer] =
    useState<{ id: number; email: string; username: string }[]>();
  useEffect(() => {
    fetch("/api/users")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setUSer(data));
  }, []);

  return (
    <div>
      {user?.map((items) => (
        <div key={items.id} style={{ display: "flex", gap: "6px" }}>
          <p>userName: {items.username} </p>
          <p>userName: {items.email} </p>
        </div>
      ))}
    </div>
  );
}

"use client";

import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState } from "react";
import { toast } from "sonner";

export default function NewsLetter() {
  const [email, setEmail] = useState("");

  const handleSubscribeToNewsLetter = () => {
    if (email.length === 0 && email.trim() === "") {
      toast.error("Enter an email first.");
      return;
    }

    toast.success(`${email} subscribed to news letter.`);
  };

  return (
    <div className="flex items-center w-2/3">
      <Input
        type="email"
        name="email"
        placeholder="john@gmail.com"
        className="p-5 rounded-tr-none rounded-br-none"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button
        onClick={handleSubscribeToNewsLetter}
        className="rounded-tl-none rounded-bl-none !p-5"
      >
        Subscribe
      </Button>
    </div>
  );
}

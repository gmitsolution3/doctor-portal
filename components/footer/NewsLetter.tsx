"use client";

import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useState } from "react";
import { toast } from "sonner";

export default function NewsLetter() {
  const [email, setEmail] = useState("");

  const handleSubscribeToNewsLetter = () => {
    if (email.length === 0 || email.trim() === "") {
      toast.error("Enter an email first.");
      return;
    }

    toast.success(`${email} subscribed to news letter.`);
    setEmail(""); // Clear input after successful subscription
  };

  const handleKeyPress = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      handleSubscribeToNewsLetter();
    }
  };

  return (
    <div className="flex items-stretch w-full sm:w-4/5 md:w-3/4 lg:w-2/3">
      <Input
        type="email"
        name="email"
        placeholder="john@gmail.com"
        className="h-12 px-4 md:px-5 rounded-tr-none rounded-br-none text-sm md:text-base flex-1"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyUp={handleKeyPress}
      />
      <Button
        onClick={handleSubscribeToNewsLetter}
        className="h-12 px-6 md:px-8 rounded-tl-none rounded-bl-none text-sm md:text-base whitespace-nowrap"
      >
        Subscribe
      </Button>
    </div>
  );
}

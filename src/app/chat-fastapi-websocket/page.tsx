import React from "react";
import Chat from "./_common/components/Chat";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const ChatPage = () => {
  return (
    <div className="h-[100vh] flex flex-col items-center justify-center overflow-hidden w-full p-4">
      <div className="flex flex-row justify-items-start w-full">
        <Link href={"/"}>
          <Button>{`<= Home`}</Button>
        </Link>
      </div>
      <Chat />
    </div>
  );
};

export default ChatPage;

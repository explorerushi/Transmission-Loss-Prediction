'use client';

import React from 'react';
import { X, Send, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Message } from '@/types';

interface ChatAssistantProps {
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  messages: Message[];
  newMessage: string;
  setNewMessage: (message: string) => void;
  handleSendMessage: () => void;
  isTyping: boolean;
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({
  chatOpen,
  setChatOpen,
  messages,
  newMessage,
  setNewMessage,
  handleSendMessage,
  isTyping,
}) => {
  const ChatContent = () => (
    <>
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h2 className="font-semibold">Chat Assistant</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setChatOpen(false)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs rounded-lg p-3 ${
                message.sender === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.text}</p>
              <p className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-muted text-foreground rounded-lg p-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="p-4 border-t border-border">
        <div className="flex space-x-2">
          <Input
            placeholder="Ask about transmission loss..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage();
            }}
          />
          <Button
            size="icon"
            onClick={handleSendMessage}
            disabled={newMessage.trim() === ""}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Chat */}
      <aside className={`hidden lg:block bg-muted/50 border-l border-border transition-all duration-300 ease-in-out ${
        chatOpen ? "w-80" : "w-0"
      }`}>
        {chatOpen && (
          <div className="h-full flex flex-col">
            <ChatContent />
          </div>
        )}
      </aside>

      {/* Mobile Chat */}
      {chatOpen && (
        <div className="lg:hidden fixed inset-0 bg-background z-50 flex flex-col">
          <ChatContent />
        </div>
      )}

      {/* Mobile Chat Toggle Button */}
      {!chatOpen && (
        <Button
          className="fixed bottom-6 right-6 rounded-full w-14 h-14 lg:hidden shadow-lg"
          onClick={() => setChatOpen(true)}
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}
    </>
  );
};
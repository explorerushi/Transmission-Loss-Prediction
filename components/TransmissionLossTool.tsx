// components/TransmissionLossTool.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { ParameterInput } from '@/components/features/ParameterInput';
import { GraphVisualization } from '@/components/features/GraphVisualization';
import { ChatAssistant } from '@/components/features/ChatAssistant';
import { useTransmissionLoss } from '@/hooks/useTransmissionLoss';
import { ActiveTab, Message } from '@/types';

const TransmissionLossTool = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // State to show/hide Parameters section
  const [paramsOpen, setParamsOpen] = useState(true);

  const {
    parameters,
    graphData,
    messages,
    setMessages,
    handleParameterChange,
    simulateRecalculation,
    generateBotResponse,
  } = useTransmissionLoss();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    const userMessage: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages([...messages, userMessage]);
    setNewMessage('');
    setIsTyping(true);
    setTimeout(() => {
      const responseText = generateBotResponse(newMessage);
      const botResponse: Message = {
        id: messages.length + 2,
        text: responseText,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark' : ''}`}>
      <Header
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          sidebarOpen={sidebarOpen}
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'parameters') setParamsOpen(!paramsOpen);
          }}
          setChatOpen={setChatOpen}
        />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            {paramsOpen && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <ParameterInput
                  parameters={parameters}
                  handleParameterChange={handleParameterChange}
                  onCalculate={simulateRecalculation}
                />
                <GraphVisualization graphData={graphData} />
              </div>
            )}
            {!paramsOpen && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2">
                  <GraphVisualization graphData={graphData} />
                </div>
              </div>
            )}
          </div>
        </main>

        <ChatAssistant
          chatOpen={chatOpen}
          setChatOpen={setChatOpen}
          messages={messages}
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          handleSendMessage={handleSendMessage}
          isTyping={isTyping}
        />
      </div>

      <Footer />
    </div>
  );
};

export default TransmissionLossTool;

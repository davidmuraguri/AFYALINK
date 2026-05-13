import React, { useState, useEffect, useRef } from 'react';
import { Send, Phone, Video } from 'lucide-react';
import toast from 'react-hot-toast';

const ChatInterface = ({ user, userType, selectedPatient, selectedDoctor }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef(null);
  
  const otherPerson = userType === 'doctor' ? selectedPatient : selectedDoctor;
  const otherName = otherPerson?.name || (userType === 'doctor' ? 'Patient' : 'Dr. Smith');

  useEffect(() => {
    // Load mock messages
    const mockMessages = [
      { id: 1, sender: otherName, text: 'Hello! How can I help you today?', time: '10:00 AM', isUser: false },
      { id: 2, sender: user.name, text: `Hi ${otherName}, I need consultation about my condition.`, time: '10:02 AM', isUser: true },
    ];
    setMessages(mockMessages);
    scrollToBottom();
  }, [otherName, user.name]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const newMsg = {
      id: messages.length + 1,
      sender: user.name,
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isUser: true
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');
    scrollToBottom();
    
    // Simulate response
    setTimeout(() => {
     
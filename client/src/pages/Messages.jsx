import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { VerifiedBadge } from '../components/common/Badges';
import {
  Search,
  Send,
  MessageSquare,
  User,
  ArrowLeft,
  Circle,
  Clock,
  CheckCheck,
  Check,
} from 'lucide-react';
import api from '../services/api';

export const Messages = () => {
  const { user } = useAuth();
  const { socket } = useSocket();
  const location = useLocation();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef(null);

  // Parse query param ?user=...
  const queryParams = new URLSearchParams(location.search);
  const targetUserIdFromUrl = queryParams.get('user');

  // 1. Fetch conversations
  const fetchConversations = async () => {
    try {
      setLoading(true);
      const res = await api.get('/messages/conversations');
      if (res.data.success) {
        setConversations(res.data.data);

        // If user query param exists, find or load that user
        if (targetUserIdFromUrl) {
          const match = res.data.data.find(
            (c) => c.otherUser?._id === targetUserIdFromUrl
          );
          if (match) {
            setSelectedUser(match.otherUser);
          } else {
            // Load user profile directly
            const userRes = await api.get(`/users/${targetUserIdFromUrl}`);
            if (userRes.data.success) {
              setSelectedUser(userRes.data.data.user);
            }
          }
        } else if (res.data.data.length > 0 && !selectedUser) {
          setSelectedUser(res.data.data[0].otherUser);
        }
      }
    } catch (err) {
      console.error('Error fetching conversations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, [targetUserIdFromUrl]);

  // 2. Fetch messages with selected user
  const fetchMessages = async (targetId) => {
    try {
      setLoadingMessages(true);
      const res = await api.get(`/messages/${targetId}`);
      if (res.data.success) {
        setMessages(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching messages:', err);
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    if (selectedUser?._id) {
      fetchMessages(selectedUser._id);
    }
  }, [selectedUser?._id]);

  // 3. Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 4. Socket.io Real-Time Listener
  useEffect(() => {
    if (socket) {
      const handleReceiveMessage = (data) => {
        if (
          selectedUser &&
          (data.sender === selectedUser._id || data.receiverId === selectedUser._id)
        ) {
          setMessages((prev) => [...prev, data]);
        }
        fetchConversations();
      };

      socket.on('receive_message', handleReceiveMessage);
      return () => {
        socket.off('receive_message', handleReceiveMessage);
      };
    }
  }, [socket, selectedUser]);

  // 5. Send message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser?._id || sending) return;

    const messageText = newMessage.trim();
    setNewMessage('');
    setSending(true);

    try {
      const res = await api.post('/messages', {
        receiverId: selectedUser._id,
        message: messageText,
      });

      if (res.data.success) {
        setMessages((prev) => [...prev, res.data.data]);

        // Emit through socket for instant real-time delivery
        if (socket) {
          socket.emit('send_message', {
            ...res.data.data,
            receiverId: selectedUser._id,
          });
        }

        fetchConversations();
      }
    } catch (err) {
      console.error('Error sending message:', err);
    } finally {
      setSending(false);
    }
  };

  const filteredConversations = conversations.filter((c) =>
    c.otherUser?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in">
      <div className="glass-card rounded-3xl overflow-hidden border border-slate-800 shadow-2xl h-[78vh] flex flex-col md:flex-row">
        {/* Left Side: Conversation Threads List */}
        <div
          className={`w-full md:w-80 lg:w-96 border-r border-slate-800 flex flex-col bg-slate-950/70 ${
            selectedUser ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Header & Search */}
          <div className="p-4 border-b border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-white">Direct Messages</h2>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Live Chat
              </span>
            </div>

            <div className="relative">
              <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60 p-2 space-y-1">
            {loading ? (
              <p className="text-center text-xs text-slate-500 py-10">Loading messages...</p>
            ) : filteredConversations.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 space-y-2">
                <MessageSquare size={24} className="mx-auto text-slate-600" />
                <p>No active conversations yet.</p>
                <p className="text-[11px]">Visit Discover or Profiles to start messaging!</p>
              </div>
            ) : (
              filteredConversations.map((c) => {
                const isSelected = selectedUser?._id === c.otherUser?._id;
                return (
                  <div
                    key={c.conversationId}
                    onClick={() => setSelectedUser(c.otherUser)}
                    className={`p-3 rounded-2xl cursor-pointer transition-all flex items-center gap-3 ${
                      isSelected
                        ? 'bg-slate-800/90 border border-slate-700/80 shadow-md'
                        : 'hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="relative flex-shrink-0">
                      <img
                        src={c.otherUser?.profileImage}
                        alt={c.otherUser?.name}
                        className="w-11 h-11 rounded-2xl object-cover border border-slate-700"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <div className="flex items-center gap-1">
                          <span className="font-bold text-xs text-white truncate">
                            {c.otherUser?.name}
                          </span>
                          {c.otherUser?.isVerified && <VerifiedBadge size={12} />}
                        </div>
                        <span className="text-[10px] text-slate-500">
                          {new Date(c.lastMessageDate).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="text-[11px] text-slate-400 truncate max-w-[180px]">
                          {c.lastMessage}
                        </p>
                        {c.unreadCount > 0 && (
                          <span className="px-1.5 py-0.2 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black">
                            {c.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Active Chat Window */}
        <div className={`flex-1 flex flex-col bg-slate-900/40 ${!selectedUser ? 'hidden md:flex' : 'flex'}`}>
          {selectedUser ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedUser(null)}
                    className="md:hidden p-1 rounded-lg text-slate-400 hover:text-white"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <img
                    src={selectedUser.profileImage}
                    alt={selectedUser.name}
                    className="w-10 h-10 rounded-2xl object-cover border border-slate-700"
                  />

                  <div>
                    <div className="flex items-center gap-1.5">
                      <Link
                        to={`/profile/${selectedUser._id}`}
                        className="font-bold text-sm text-white hover:text-emerald-400 transition-colors"
                      >
                        {selectedUser.name}
                      </Link>
                      {selectedUser.isVerified && <VerifiedBadge size={14} />}
                    </div>
                    <p className="text-[11px] text-emerald-400 font-semibold uppercase">
                      {selectedUser.role} • {selectedUser.location || 'London'}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/profile/${selectedUser._id}`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition-colors"
                >
                  View Portfolio
                </Link>
              </div>

              {/* Messages Scroll Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {loadingMessages ? (
                  <div className="py-20 text-center text-xs text-slate-500">
                    Loading chat messages...
                  </div>
                ) : messages.length === 0 ? (
                  <div className="py-20 text-center text-xs text-slate-500 space-y-2">
                    <MessageSquare size={32} className="mx-auto text-slate-600" />
                    <p className="font-bold text-slate-400">No messages yet.</p>
                    <p>Send a message below to connect about football opportunities!</p>
                  </div>
                ) : (
                  messages.map((m) => {
                    const isMe = (typeof m.sender === 'string' ? m.sender : m.sender?._id) === user?._id;
                    return (
                      <div
                        key={m._id}
                        className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}
                      >
                        {!isMe && (
                          <img
                            src={selectedUser.profileImage}
                            alt="Sender"
                            className="w-7 h-7 rounded-full object-cover border border-slate-700 mb-1"
                          />
                        )}

                        <div
                          className={`max-w-xs sm:max-w-md p-3.5 rounded-2xl text-xs leading-relaxed shadow-md ${
                            isMe
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-medium rounded-br-none'
                              : 'bg-slate-800 text-slate-100 rounded-bl-none border border-slate-700/60'
                          }`}
                        >
                          <p>{m.message}</p>
                          <div
                            className={`flex items-center justify-end gap-1 mt-1 text-[9px] ${
                              isMe ? 'text-emerald-950/70 font-semibold' : 'text-slate-400'
                            }`}
                          >
                            <span>
                              {new Date(m.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                            {isMe && <CheckCheck size={11} />}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input Bar */}
              <form
                onSubmit={handleSendMessage}
                className="p-3 border-t border-slate-800 bg-slate-950/60 flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder={`Send message to ${selectedUser.name.split(' ')[0]}...`}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white focus:border-emerald-500 focus:outline-none placeholder-slate-500"
                />

                <button
                  type="submit"
                  disabled={sending || !newMessage.trim()}
                  className="p-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black disabled:opacity-40 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                >
                  <Send size={16} />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-3">
              <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800">
                <MessageSquare size={36} className="text-emerald-400" />
              </div>
              <h3 className="text-base font-bold text-white">AthleteX Direct Chat</h3>
              <p className="text-xs max-w-sm">
                Select a contact on the left or browse profiles to start real-time sports conversations.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

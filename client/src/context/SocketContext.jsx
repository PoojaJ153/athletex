import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { user } = useAuth();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (user?._id) {
      const socketUrl =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
          ? 'http://localhost:5000'
          : window.location.origin;

      try {
        const newSocket = io(socketUrl, {
          reconnectionDelayMax: 10000,
          transports: ['polling', 'websocket'],
        });

        newSocket.on('connect', () => {
          console.log('⚡ Socket connected to AthleteX real-time gateway');
          newSocket.emit('join_user', user._id);
        });

        newSocket.on('connect_error', (err) => {
          console.warn('Socket gateway fallback:', err.message);
        });

        setSocket(newSocket);

        return () => {
          newSocket.disconnect();
        };
      } catch (err) {
        console.warn('Socket init warning:', err);
      }
    } else {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
    }
  }, [user?._id]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);

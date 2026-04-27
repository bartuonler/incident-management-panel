'use client';

import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { Incident } from '@/lib/api';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';

interface SocketHandlers {
  onCreated?: (incident: Incident) => void;
  onUpdated?: (incident: Incident) => void;
  onDeleted?: (data: { id: string }) => void;
}

export function useSocket({ onCreated, onUpdated, onDeleted }: SocketHandlers) {
  useEffect(() => {
    const socket = io(WS_URL);

    socket.on('incident:created', (data: Incident) => onCreated?.(data));
    socket.on('incident:updated', (data: Incident) => onUpdated?.(data));
    socket.on('incident:deleted', (data: { id: string }) => onDeleted?.(data));

    return () => {
      socket.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

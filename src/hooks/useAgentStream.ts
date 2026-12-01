import { useCallback, useEffect, useRef, useState } from 'react';
import { agentApi } from '../services/api';
import { AgentEvent } from '../types';

export function useAgentStream(onCompleted?: (sessionId: string) => void) {
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const sourceRef = useRef<EventSource | null>(null);

  const closeStream = useCallback(() => {
    if (sourceRef.current) {
      sourceRef.current.close();
      sourceRef.current = null;
    }
    setIsStreaming(false);
  }, []);

  const subscribe = useCallback(
    (sessionId: string) => {
      closeStream();
      setEvents([]);
      setIsStreaming(true);

      const url = agentApi.getSseUrl(sessionId);
      const es = new EventSource(url);
      sourceRef.current = es;

      es.addEventListener('agent_step', (msg) => {
        try {
          const parsed = JSON.parse((msg as MessageEvent).data) as AgentEvent;
          setEvents((prev) => {
            if (prev.some((e) => e.id === parsed.id)) return prev;
            return [...prev, parsed];
          });
          if (parsed.status === 'waiting_for_approval' || parsed.status === 'failed') {
            onCompleted?.(sessionId);
          }
        } catch {
          // ignore malformed event chunks
        }
      });

      es.addEventListener('stream_end', () => {
        closeStream();
        onCompleted?.(sessionId);
      });

      es.onerror = () => {
        closeStream();
        onCompleted?.(sessionId);
      };
    },
    [closeStream, onCompleted]
  );

  useEffect(() => closeStream, [closeStream]);

  return { events, setEvents, isStreaming, subscribe, closeStream };
}

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { getRedQueenResponse } from '../services/geminiService';
import { PulseBeacon, TacticalReveal, TACTICAL_EASE } from './MotionPrimitives';

const RedQueenAI = () => {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user'|'model', text: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentTypedText, setCurrentTypedText] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const simulateAIResponse = async (userText: string) => {
    setIsTyping(true);
    setCurrentTypedText('');
    
    // Add user message immediately
    const updatedMessages = [...messages, { role: 'user' as const, text: userText }];
    setMessages(updatedMessages);
    
    // Format history for Gemini (excluding the last user message we just sent)
    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    })) as any;

    const response = await getRedQueenResponse(history, userText);
    
    // Typewriter effect for the response
    let i = 0;
    const typeInterval = setInterval(() => {
      setCurrentTypedText(response.substring(0, i + 1));
      i++;
      if (i >= response.length) {
        clearInterval(typeInterval);
        setIsTyping(false);
        setMessages(prev => [...prev, { role: 'model', text: response }]);
        setCurrentTypedText('');
      }
    }, 20); // Faster typing speed
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    const text = input;
    setInput('');
    simulateAIResponse(text);
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, currentTypedText]);

  return (
    <section className="relative z-10 py-24 px-6 md:px-12 bg-black">
      <div className="max-w-4xl mx-auto">
        <TacticalReveal accentLine="red" className="text-center mb-12">
          <h3 className="font-mono text-neon-red text-sm tracking-widest uppercase mb-2 flex items-center justify-center gap-2">
            <PulseBeacon colorClass="bg-neon-red" sizeClass="w-2 h-2" />
            {t('red_queen.uplink_title', 'Uplink Establecido')}
          </h3>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-wider text-white">
            {t('red_queen.ai_title', 'IA Táctica "Red Queen"')}
          </h2>
        </TacticalReveal>

        <TacticalReveal delay={0.08} className="relative bg-[#050505] border-2 border-gray-800 hover:border-blood-red/60 transition-colors rounded-md overflow-hidden flex flex-col h-[500px] shadow-[0_0_40px_rgba(158,0,0,0.18)]">
          {/* Scanline CRT sutil */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-neon-red/10 to-transparent animate-tactical-scanline z-20" />
          {/* Console Header */}
          <div className="bg-gray-900 border-b border-gray-800 px-4 py-2 flex items-center justify-between">
            <span className="font-mono text-xs text-red-500 flex items-center gap-2">
              <PulseBeacon colorClass="bg-red-500" sizeClass="w-2 h-2" />
              {t('red_queen.log_sys', 'SYS.RED_QUEEN.V4.1')}
            </span>
            <div className="flex space-x-1">
              <div className="w-3 h-3 bg-gray-700 rounded-full" />
              <div className="w-3 h-3 bg-gray-700 rounded-full" />
              <div className="w-3 h-3 bg-gray-700 rounded-full" />
            </div>
          </div>

          {/* Console Screen */}
          <div 
            ref={chatContainerRef}
            className="flex-1 p-6 overflow-y-auto font-mono text-sm space-y-4 bg-[#020202]"
          >
            <div className="text-gray-500">
              <p>{t('red_queen.log_initializing', 'Iniciando protocolo de enlace táctico...')}</p>
              <p>{t('red_queen.log_secure', 'Conexión segura establecida con Mainframe.')}</p>
              <p>{t('red_queen.log_waiting', 'Esperando input del comandante...')}</p>
              <br/>
            </div>
            
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10, x: msg.role === 'user' ? 12 : -12 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.28, ease: TACTICAL_EASE }}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <span className={`text-xs mb-1 ${msg.role === 'user' ? 'text-gray-600' : 'text-blood-red'}`}>
                  {msg.role === 'user' ? t('red_queen.role_commander', 'COMANDANTE') : t('red_queen.role_ai', 'RED QUEEN')}
                </span>
                <div className={`whitespace-pre-wrap ${msg.role === 'user' ? 'text-gray-300' : 'text-neon-red'}`}>
                  {msg.role === 'user' ? `> ${msg.text}` : msg.text}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-start"
              >
                <span className="text-xs mb-1 text-blood-red">{t('red_queen.role_ai', 'RED QUEEN')}</span>
                <div className="whitespace-pre-wrap text-neon-red drop-shadow-[0_0_5px_rgba(255,42,42,0.5)]">
                  {currentTypedText}<span className="animate-pulse bg-neon-red w-[8px] h-[16px] inline-block ml-1 align-middle"></span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-4 bg-black border-t border-gray-800 flex flex-col md:flex-row gap-4">
            <textarea 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t('red_queen.input_placeholder', 'Describa su situación de combate...')}
              className="flex-1 bg-[#111] border border-gray-700 text-white font-mono text-sm p-3 focus:border-blood-red outline-none resize-none h-16 transition-colors"
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <motion.button 
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              disabled={isTyping || !input.trim()}
              className="bg-gray-800 hover:bg-blood-red disabled:opacity-50 disabled:hover:bg-gray-800 text-white font-mono uppercase text-sm px-6 transition-colors duration-300 h-16 cursor-pointer"
            >
              {t('red_queen.btn_send', 'Enviar')}
            </motion.button>
          </form>
        </TacticalReveal>
      </div>
    </section>
  );
};

export default RedQueenAI;

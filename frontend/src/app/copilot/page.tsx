'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Database
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  dataCard?: {
    title: string;
    type: 'table' | 'metric' | 'alert';
    items: any[];
  };
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: '¡Hola Diego! Soy tu Copiloto WebPos AI. Puedo responder preguntas sobre tus ventas en tiempo real, proyectar órdenes de compra o comparar el rendimiento de tus marcas con los datos de consumo comunal.',
      timestamp: 'Ahora',
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const samplePrompts = [
    '¿Cuál fue mi producto más vendido esta semana?',
    '¿Qué productos debería comprar para el próximo mes?',
    '¿Qué clientes han disminuido sus compras?',
    '¿Qué marca está creciendo más rápido en mi comuna?',
  ];

  const handleSendQuery = (queryText: string) => {
    if (!queryText.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let assistantMsg: ChatMessage;

      const lower = queryText.toLowerCase();

      if (lower.includes('más vendido') || lower.includes('mas vendido') || lower.includes('top')) {
        assistantMsg = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: 'Analizando tus boletas emitidas en PostgreSQL RLS: Tu producto estrella durante los últimos 7 días ha sido **Coca Cola 1.5L Original** con **142 unidades vendidas** y una facturación neta de **$282.580 CLP**. Representa el 18.4% de la facturación de tu local esta semana.',
          timestamp: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
          dataCard: {
            title: 'Top 3 Productos Más Vendidos (Últimos 7 Días)',
            type: 'table',
            items: [
              { producto: 'Coca Cola 1.5L Original', unidades: '142 un.', total: '$282.580 CLP', margen: '34%' },
              { producto: 'Cerveza Corona 330ml Pack 6', unidades: '89 un.', total: '$533.110 CLP', margen: '28%' },
              { producto: 'Pan de Molde Castaño 550g', unidades: '74 un.', total: '$147.260 CLP', margen: '22%' },
            ],
          },
        };
      } else if (lower.includes('comprar') || lower.includes('reabastecer') || lower.includes('mes')) {
        assistantMsg = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: 'Según la velocidad de venta de los últimos 30 días y los tiempos de despacho habituales de tus proveedores en Santiago, debes emitir **3 órdenes de compra con urgencia alta** para no quebrar stock este fin de semana:',
          timestamp: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
          dataCard: {
            title: 'Sugerencia de Reabastecimiento Inteligente',
            type: 'table',
            items: [
              { producto: 'Papas Fritas Lays Clásicas 250g', unidades: 'Pedir 48 un.', total: 'Sin Stock (0)', margen: 'Evercrisp' },
              { producto: 'Cerveza Corona 330ml Pack 6', unidades: 'Pedir 36 un.', total: 'Crítico (4 un.)', margen: 'Cervecería Chile' },
              { producto: 'Coca Cola 1.5L Original', unidades: 'Pedir 60 un.', total: 'Bajo (16 un.)', margen: 'Coca-Cola Andina' },
            ],
          },
        };
      } else if (lower.includes('cliente') || lower.includes('disminuido') || lower.includes('inactivo')) {
        assistantMsg = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: 'Revisé la matriz RFM de tu CRM: Detectamos **3 clientes VIP** que llevaban un ciclo de compra cada 5 días y hoy registran más de 20 días sin volver. Te sugiero enviarles un cupón por WhatsApp para reactivarlos.',
          timestamp: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
          dataCard: {
            title: 'Clientes VIP en Riesgo de Deserción (Churn)',
            type: 'table',
            items: [
              { producto: 'Patricia Morales Soto', unidades: '12.451.789-3', total: '$350.000 gastados', margen: 'Hace 38 días' },
              { producto: 'Rodrigo Morales', unidades: '15.421.902-1', total: '$420.000 gastados', margen: 'Hace 24 días' },
              { producto: 'Camila Sepúlveda', unidades: '17.892.411-K', total: '$315.000 gastados', margen: 'Hace 22 días' },
            ],
          },
        };
      } else if (lower.includes('marca') || lower.includes('creciendo') || lower.includes('comuna')) {
        assistantMsg = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: 'Cruzando los datos con el **Data Lake Nacional de Consumo** para la comuna de Providencia: La marca de mayor aceleración es **Monster Energy (+42.3% MoM)**, especialmente el formato Ultra White 473ml. Si amplías su exhibición en la vitrina refrigerada, proyectamos un ingreso adicional de $85.000 CLP semanales.',
          timestamp: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
        };
      } else {
        assistantMsg = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: `He procesado tu consulta: "${queryText}". Todos los datos de tu negocio en WebPos AI se encuentran sincronizados. Puedes consultar sobre ventas de ayer, alertas de quiebre de stock, márgenes por categoría o comparativas del Data Lake.`,
          timestamp: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
        };
      }

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-6 overflow-hidden">
      
      {/* Copilot Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-bold text-white">Copiloto Comercial WebPos AI</h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                Text-to-SQL + Context Engine
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Consultas en lenguaje natural conectadas a tus datos operacionales y al Data Lake Nacional.
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center space-x-2 text-xs text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-800/80 px-3 py-1.5 rounded-xl">
          <Database className="w-3.5 h-3.5" />
          <span>Datos en Vivo</span>
        </div>
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${
              msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                msg.sender === 'user'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-slate-800 text-cyan-400 border border-slate-700'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-xl text-xs ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
              <div
                className={`p-4 rounded-2xl leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyan-600 text-white font-medium rounded-tr-none'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none shadow-lg'
                }`}
              >
                {msg.text}

                {/* Render Rich Table Card if present */}
                {msg.dataCard && (
                  <div className="mt-3 pt-3 border-t border-slate-800">
                    <div className="text-[11px] font-bold text-cyan-400 mb-2">
                      {msg.dataCard.title}
                    </div>
                    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
                      <table className="w-full text-left text-[11px]">
                        <thead>
                          <tr className="border-b border-slate-800 text-slate-400 uppercase text-[9px] bg-slate-950/60">
                            <th className="py-2 px-3">Detalle</th>
                            <th className="py-2 px-3">Métrica</th>
                            <th className="py-2 px-3 text-right">Referencia</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {msg.dataCard.items.map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-800/40">
                              <td className="py-2 px-3 font-semibold text-slate-100">{row.producto}</td>
                              <td className="py-2 px-3 font-mono text-cyan-300">{row.unidades}</td>
                              <td className="py-2 px-3 text-right font-mono text-emerald-400">{row.total}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block px-1">{msg.timestamp}</span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center space-x-2 text-xs text-slate-400 italic py-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>Consultando modelo predictivo y bases de datos seguras...</span>
          </div>
        )}
      </div>

      {/* Suggested Prompts */}
      <div className="pt-2 pb-3 border-t border-slate-800">
        <span className="text-[10px] text-slate-500 uppercase font-bold block mb-2">
          Preguntas Rápidas Sugeridas:
        </span>
        <div className="flex flex-wrap gap-2">
          {samplePrompts.map((p) => (
            <button
              key={p}
              onClick={() => handleSendQuery(p)}
              className="text-xs px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors flex items-center space-x-1"
            >
              <span>{p}</span>
              <ArrowRight className="w-3 h-3 text-cyan-400" />
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendQuery(inputQuery);
        }}
        className="flex items-center space-x-2"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Haz una pregunta sobre tus ventas, clientes o inventario..."
          className="flex-1 px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-lg shadow-cyan-500/20 transition-all"
        >
          <span>Consultar</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

    </div>
  );
}

import React, { useState } from 'react';
import { P2PRequest, LanguageType, ChatMessage } from '../types';
import { PROCESS_STEPS } from '../data/mockData';
import { Plane, Search, Clock, CheckCircle2, AlertCircle, MessageSquare, Send, Bot, User, ArrowRight } from 'lucide-react';

interface Tab2TrackerProps {
  requests: P2PRequest[];
  language: LanguageType;
}

export const Tab2Tracker: React.FC<Tab2TrackerProps> = ({ requests, language }) => {
  const [selectedRequestId, setSelectedRequestId] = useState<string>(requests[0]?.id || 'REQ-1042');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [chatInput, setChatInput] = useState<string>('');
  
  // Chat messages state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: language === 'en'
        ? 'Welcome to P2P FlightDeck Assistant. Ask me anything about request statuses, SLA delays, or approval routing in English or Arabic.'
        : 'مرحباً بك في مساعد نظام P2P FlightDeck. اسألني عن حالة الطلبات، أو تأخيرات اتفاقية مستوى الخدمة، باللغتين العربية أو الإنجليزية.',
      timestamp: '09:00',
      language: language
    }
  ]);

  const selectedReq = requests.find(r => r.id === selectedRequestId) || requests[0];

  const filteredRequests = requests.filter(r => 
    r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.positionTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendChat = (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    const query = customPrompt || chatInput;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customPrompt) setChatInput('');

    // Simulate intelligent assistant response
    setTimeout(() => {
      let replyText = '';
      const qLower = query.toLowerCase();

      if (qLower.includes('req-1042') || qLower.includes('1042') || qLower.includes('طلب')) {
        replyText = language === 'en'
          ? 'Request REQ-1042 (Move Employee: First Officer B777) is currently at Step 3 (Org Design & Grade Governance). Assigned to team Org-Design-Core. Elapsed time: 19.5h vs 24h SLA. Predicted outcome: On-Time (Low Risk).'
          : 'الطلب REQ-1042 (نقل موظف: ضابط اول بوينغ 777) موجود حالياً في الخطوة 3 (تصميم الهيكل وحوكمة الدرجات). مسند إلى فريق Org-Design-Core. الوقت المنقضي: 19.5 ساعة مقابل اتفاقية 24 ساعة.';
      } else if (qLower.includes('req-1089') || qLower.includes('1089') || qLower.includes('متأخر') || qLower.includes('delayed')) {
        replyText = language === 'en'
          ? 'Request REQ-1089 (Create Position - Cloud Platform Architect) is delayed at Step 4 (Finance Approval). Elapsed time: 44.2h vs 36h SLA target. Root cause: High queue volume at Finance-Desk-1.'
          : 'الطلب REQ-1089 (إنشاء وظيفة) متأخر في الخطوة 4 (اعتماد الشؤون المالية). الوقت المنقضي: 44.2 ساعة مقابل اتفاقية 36 ساعة.';
      } else {
        replyText = language === 'en'
          ? `I checked your query regarding "${query}". Currently, all active P2P requests in ${selectedReq?.department || 'Flight Operations'} are progressing through the 6-stage Emirates flight path with 92% SLA compliance.`
          : `لقد راجعت استفسارك حول "${query}". حالياً، جميع طلبات P2P النشطة تسير بشكل طبيعي مع التزام بنسبة 92% بـ SLAs.`;
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language
      };
      setMessages(prev => [...prev, botMsg]);
    }, 500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header intro */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {language === 'en' ? 'Live Request Tracker & EN/AR Assistant' : 'المتتبع الحي للطلبات والمساعد الثنائي اللغات'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {language === 'en'
              ? 'Track in-flight P2P requests along the 6-stage Emirates Flight Path with real-time SLA pacing and bilingual AI conversational guidance.'
              : 'تتبع طلبات P2P الجارية عبر مسار رحلة طيران الإمارات مع إرشادات الذكاء الاصطناعي.'}
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={language === 'en' ? 'Search ID, Title, Dept...' : 'البحث برقم الطلب، المسمى...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-700"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Request List & Flight Path (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Request Selector Cards */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-700 px-2">
              {language === 'en' ? 'Active In-Flight Requests' : 'الطلبات النشطة الجارية'}
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {filteredRequests.map((req) => {
                const isSelected = req.id === selectedRequestId;
                return (
                  <div
                    key={req.id}
                    onClick={() => setSelectedRequestId(req.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-red-50/70 border-red-300 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-mono text-red-700">{req.id}</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">{req.type}</span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                          req.status === 'In-Flight' ? 'bg-amber-100 text-amber-800' :
                          req.status === 'Returned' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {req.status}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900 mt-1">{req.positionTitle}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{req.department} · Grade {req.grade}</div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-bold text-slate-900">Step {req.currentStep} of 6</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{req.elapsedHours}h elapsed</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Flight Path Step-by-Step Visualization */}
          {selectedReq && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <div className="text-xs font-semibold text-red-700 uppercase tracking-wider">Request Pipeline Inspector</div>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">{selectedReq.id}: {selectedReq.positionTitle}</h2>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Predicted Outcome</div>
                  <div className={`text-xs font-bold mt-0.5 ${
                    selectedReq.predictedOutcome.includes('On-Time') ? 'text-emerald-600' :
                    selectedReq.predictedOutcome.includes('Delayed') ? 'text-amber-600' : 'text-red-600'
                  }`}>
                    {selectedReq.predictedOutcome} ({selectedReq.riskProbability}% Risk)
                  </div>
                </div>
              </div>

              {/* 6-Stage Flight Path Pipeline */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  {language === 'en' ? 'Emirates P2P 6-Stage Flight Path' : 'مسار رحلة P2P المكون من 6 مراحل'}
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {PROCESS_STEPS.map((step) => {
                    const isCompleted = step.stepNumber < selectedReq.currentStep;
                    const isCurrent = step.stepNumber === selectedReq.currentStep;
                    const isFuture = step.stepNumber > selectedReq.currentStep;

                    return (
                      <div
                        key={step.stepNumber}
                        className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                          isCurrent
                            ? 'bg-red-50 border-red-300 shadow-sm'
                            : isCompleted
                            ? 'bg-emerald-50/50 border-emerald-200'
                            : 'bg-slate-50 border-slate-200 opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            isCompleted ? 'bg-emerald-600 text-white' :
                            isCurrent ? 'bg-red-700 text-white animate-pulse' : 'bg-slate-300 text-slate-700'
                          }`}>
                            {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step.stepNumber}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900">
                              {language === 'en' ? step.nameEn : step.nameAr}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              Team: <span className="font-semibold text-slate-700">{step.team}</span> (Target SLA: {step.targetSlaHours}h)
                            </div>
                          </div>
                        </div>

                        <div>
                          {isCompleted && <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">Completed</span>}
                          {isCurrent && <span className="text-xs font-bold text-red-700 bg-red-100 px-2.5 py-1 rounded-full">Active Now</span>}
                          {isFuture && <span className="text-xs font-medium text-slate-500">Pending</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Evidence & Dependencies */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Deterministic Evidence Trail & Dependencies</div>
                <p className="text-xs text-slate-700 font-mono leading-relaxed">{selectedReq.evidenceCitation}</p>
                <div className="text-[11px] text-slate-500">Assigned Team: {selectedReq.assignedTeam} · Effective Date: {selectedReq.effectiveDate}</div>
              </div>

            </div>
          )}

        </div>

        {/* Right Column: Bilingual EN/AR Conversational Assistant (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-24 flex flex-col h-[640px]">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 shrink-0">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-red-700" />
              <h2 className="text-base font-bold text-slate-900">
                {language === 'en' ? 'Ask P2P FlightDeck (EN / العربية)' : 'اسأل مساعد P2P FlightDeck'}
              </h2>
            </div>
            <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded">AI Agent</span>
          </div>

          {/* Chat Messages Log */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-red-700 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                
                <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white rounded-br-none'
                    : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200'
                }`}>
                  <p>{msg.text}</p>
                  <div className={`text-[10px] mt-1.5 text-right ${msg.sender === 'user' ? 'text-slate-400' : 'text-slate-600'}`}>
                    {msg.timestamp}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Click Prompts */}
          <div className="py-2 border-t border-slate-100 shrink-0">
            <div className="text-[11px] text-slate-500 mb-2 font-medium">Quick Suggestions:</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => handleSendChat(undefined, 'Where is my transfer request REQ-1042?')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] rounded-lg transition-colors"
              >
                REQ-1042 Status?
              </button>
              <button
                onClick={() => handleSendChat(undefined, 'أين طلب النقل الخاص بي REQ-1042؟')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] rounded-lg transition-colors"
              >
                أين طلب النقل REQ-1042؟
              </button>
              <button
                onClick={() => handleSendChat(undefined, 'Why is REQ-1089 delayed?')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] rounded-lg transition-colors"
              >
                Why is REQ-1089 delayed?
              </button>
            </div>
          </div>

          {/* Chat Input Form */}
          <form onSubmit={(e) => handleSendChat(e)} className="pt-2 flex items-center gap-2 shrink-0">
            <input
              type="text"
              placeholder={language === 'en' ? 'Ask in English or Arabic...' : 'اسأل بالإنجليزية أو العربية...'}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-700"
            />
            <button
              type="submit"
              className="px-3.5 py-2 bg-red-700 hover:bg-red-800 text-white rounded-xl transition-colors shrink-0 shadow"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};

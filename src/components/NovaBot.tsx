import React, { useState } from 'react';
import { Bot, Sparkles, X, ChevronLeft, Lightbulb, MessageSquare } from 'lucide-react';

interface NovaBotProps {
  initialMessage?: string;
  onSendMessage?: (msg: string) => void;
  compact?: boolean;
}

export const NovaBot: React.FC<NovaBotProps> = ({ 
  initialMessage = 'سلام! من ربو، دستیار هوش مصنوعی نوا هستم. آماده‌ایم دنیای شگفت‌انگیز AI را کشف کنیم؟', 
  onSendMessage,
  compact = false 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    { sender: 'bot', text: initialMessage }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const newMessages = [...messages, { sender: 'user' as const, text: userText }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    if (onSendMessage) {
      onSendMessage(userText);
    }

    setTimeout(() => {
      let botReply = 'عالی بود! هوش مصنوعی دقیقاً همین کار را با بررسی الگوها انجام می‌دهد. سؤالی داری که بیشتر توضیح بدهم؟';
      if (userText.includes('سلام') || userText.includes('درود')) {
        botReply = 'سلام دوست خوبم! امروز دوست داری کدام درس یا چالش را با هم بررسی کنیم؟';
      } else if (userText.includes('چیست') || userText.includes('هوش مصنوعی')) {
        botReply = 'هوش مصنوعی مثل یک مغز دیجیتال فوق‌العاده سریع است که یاد می‌گیرد کارهایی مثل نقاشی، ترجمه یا بازی را انجام دهد!';
      } else if (userText.includes('امتیاز') || userText.includes('جایزه')) {
        botReply = 'با دیدن ویدیوها، پاسخ به آزمون‌ها و انجام چالش‌ها امتیاز می‌گیری و رتبه‌ات در جدول هفتگی بالا می‌ره!';
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
      setIsTyping(false);
    }, 1000);
  };

  if (compact) {
    return (
      <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#0B1427]/5 border border-[#B7E4F7]/40 shadow-sm">
        <div className="relative flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0B1427] to-[#1E293B] flex items-center justify-center text-2xl shadow-md">
          🤖
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1427]">
            <span>ربو (دستیار نوا)</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <p className="text-xs text-neutral-600 truncate mt-0.5">{initialMessage}</p>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="px-3 py-1.5 rounded-xl bg-[#0B1427] text-white text-xs font-bold hover:bg-[#1E293B] transition-all"
        >
          گفتگو
        </button>

        {isOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4" dir="rtl">
            <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden border border-[#B7E4F7] flex flex-col max-h-[85vh]">
              <div className="bg-[#0B1427] text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#B7E4F7]/20 flex items-center justify-center text-xl">🤖</div>
                  <div>
                    <h3 className="font-bold text-sm">چت‌بات هوشمند نوا (ربو)</h3>
                    <p className="text-xs text-[#B7E4F7]">همیشه آنلاین برای پاسخ به سوالات شما</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F3F7FA]">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 ${m.sender === 'user' ? 'bg-[#0B1427] text-white' : 'bg-[#B7E4F7] text-[#0B1427]'}`}>
                      {m.sender === 'user' ? '👤' : '🤖'}
                    </div>
                    <div className={`max-w-[75%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                      m.sender === 'user' 
                        ? 'bg-[#0B1427] text-white rounded-tr-none' 
                        : 'bg-white text-[#0B1427] border border-[#B7E4F7]/40 rounded-tl-none'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-2.5 items-center text-xs text-neutral-500">
                    <div className="w-8 h-8 rounded-xl bg-[#B7E4F7] flex items-center justify-center text-sm">🤖</div>
                    <div className="bg-white p-3 rounded-2xl border border-[#B7E4F7]/40 flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#0B1427] animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-[#0B1427] animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2 h-2 rounded-full bg-[#0B1427] animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3 bg-white border-t border-[#B7E4F7]/40">
                <div className="flex gap-1.5 mb-2 overflow-x-auto pb-1 text-xs">
                  <button onClick={() => setInput('هوش مصنوعی چطور کار میکنه؟')} className="whitespace-nowrap px-3 py-1 rounded-full bg-[#F3F7FA] text-[#0B1427] hover:bg-[#B7E4F7]/30 border border-[#B7E4F7]/50">
                    💡 هوش مصنوعی چطور کار میکنه؟
                  </button>
                  <button onClick={() => setInput('چطور با ChatGPT صحبت کنم؟')} className="whitespace-nowrap px-3 py-1 rounded-full bg-[#F3F7FA] text-[#0B1427] hover:bg-[#B7E4F7]/30 border border-[#B7E4F7]/50">
                    🤖 پرامپت‌نویسی چیه؟
                  </button>
                </div>
                <form onSubmit={handleSend} className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="سؤال خود را از ربو بپرسید..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#F3F7FA] border border-[#B7E4F7]/60 text-xs text-[#0B1427] focus:outline-none focus:border-[#0B1427]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#0B1427] text-white text-xs font-bold hover:bg-[#1E293B] transition-all flex items-center gap-1"
                  >
                    <span>ارسال</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#B7E4F7]/60 shadow-lg overflow-hidden flex flex-col h-[500px]">
      <div className="bg-[#0B1427] text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#B7E4F7]/20 flex items-center justify-center text-xl shadow-inner">🤖</div>
          <div>
            <h3 className="font-bold text-sm">دستیار هوش مصنوعی نوا (ربو)</h3>
            <p className="text-xs text-[#B7E4F7]">پرسش و پاسخ رایگان در طول یادگیری</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          آنلاین
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F3F7FA]">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-base shadow-sm flex-shrink-0 ${m.sender === 'user' ? 'bg-[#0B1427] text-white' : 'bg-[#B7E4F7] text-[#0B1427]'}`}>
              {m.sender === 'user' ? '👤' : '🤖'}
            </div>
            <div className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
              m.sender === 'user' 
                ? 'bg-[#0B1427] text-white rounded-tr-none' 
                : 'bg-white text-[#0B1427] border border-[#B7E4F7]/50 rounded-tl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3 items-center text-xs text-neutral-500">
            <div className="w-9 h-9 rounded-2xl bg-[#B7E4F7] flex items-center justify-center text-base shadow-sm">🤖</div>
            <div className="bg-white p-3 rounded-2xl border border-[#B7E4F7]/50 flex gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#0B1427] animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#0B1427] animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-[#0B1427] animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-[#B7E4F7]/40">
        <div className="flex gap-2 mb-2.5 overflow-x-auto pb-1 text-xs">
          <button onClick={() => setInput('چطور یک تصویر با هوش مصنوعی بسازم؟')} className="whitespace-nowrap px-3 py-1.5 rounded-xl bg-[#F3F7FA] text-[#0B1427] hover:bg-[#B7E4F7]/40 border border-[#B7E4F7]/60 font-medium">
            🎨 ساخت تصویر
          </button>
          <button onClick={() => setInput('چطور در درس‌ها امتیاز بیشتری بگیرم؟')} className="whitespace-nowrap px-3 py-1.5 rounded-xl bg-[#F3F7FA] text-[#0B1427] hover:bg-[#B7E4F7]/40 border border-[#B7E4F7]/60 font-medium">
            ⭐ کسب امتیاز
          </button>
        </div>
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="سؤال خود را از ربو بپرسید..."
            className="flex-1 px-4 py-3 rounded-2xl bg-[#F3F7FA] border border-[#B7E4F7]/60 text-xs sm:text-sm text-[#0B1427] focus:outline-none focus:border-[#0B1427]"
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-2xl bg-[#0B1427] text-white text-xs sm:text-sm font-bold hover:bg-[#1E293B] transition-all shadow-md flex items-center gap-1.5"
          >
            <span>ارسال</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

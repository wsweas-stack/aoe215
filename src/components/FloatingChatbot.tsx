import { useState } from 'react';
import './FloatingChatbot.css';

const questionGroups = [
  [
    'كيف يمكن بناء اقتصاد عربي قائم على الإبداع؟',
    'كيف يتحول الإبداع الثقافي إلى قيمة اقتصادية مستدامة؟',
    'ما مستقبل الصناعات الإبداعية في العالم العربي؟'
  ],
  [
    'كيف يمكن تحويل الهوية والتراث العربي إلى فرص اقتصادية معاصرة؟',
    'كيف نوازن بين الحفاظ على الأصالة الثقافية ومواكبة الابتكار؟',
    'ما دور الفنون في تشكيل مستقبل المجتمعات العربية؟'
  ],
  [
    'كيف يعيد الذكاء الاصطناعي تشكيل مستقبل الصناعات الإبداعية؟',
    'أين تلتقي التكنولوجيا مع الثقافة والفنون؟',
    'كيف يمكن للتقنيات الحديثة أن تفتح أسواقاً جديدة للمبدعين العرب؟'
  ],
  [
    'ما التحديات التي تواجه رواد الأعمال في القطاعات الإبداعية العربية؟',
    'كيف تتحول الأفكار الإبداعية إلى مشاريع قابلة للنمو؟',
    'كيف تساهم الصناعات الإبداعية في التنمية الاقتصادية والمجتمعية؟'
  ]
];

function chooseSuggestions() {
  const shuffled = [...questionGroups];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, 4).map((group) => group[Math.floor(Math.random() * group.length)]);
}

export function ChatIcon({ close = false }: { close?: boolean }) {
  return close ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.8L4 20l1.3-4.1A7.5 7.5 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function FloatingChatbot({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) {
  const [suggestions, setSuggestions] = useState(chooseSuggestions);
  const [question, setQuestion] = useState('');

  const startNewConversation = () => {
    setQuestion('');
    setSuggestions(chooseSuggestions());
  };

  return (
    <div className="floating-chat" dir="rtl">
      {isOpen && (
        <section id="aoe-chat-panel" className="floating-chat__panel" role="dialog" aria-modal="false" aria-label="محادثة الاقتصاد البرتقالي">
          <header className="floating-chat__header">
            <div className="floating-chat__identity">
              <span className="floating-chat__mark" aria-hidden="true">AOE</span>
              <div>
                <h2>الاقتصاد البرتقالي العربي</h2>
                <p>مساحة للحوار حول الإبداع والثقافة</p>
              </div>
            </div>
            <div className="floating-chat__header-actions">
              {question && (
                <button className="floating-chat__icon-button" type="button" onClick={startNewConversation} aria-label="بدء محادثة جديدة" title="محادثة جديدة">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4m-4 5a8 8 0 0 0 14.9 3M20 20v-4h-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              )}
              <button className="floating-chat__icon-button" type="button" onClick={onToggle} aria-label="إغلاق المحادثة">
                <ChatIcon close />
              </button>
            </div>
          </header>

          <div className="floating-chat__content" aria-live="polite">
            {!question ? (
              <div className="floating-chat__welcome">
                <span className="floating-chat__eyebrow">حوار يفتح آفاقاً</span>
                <h3>مرحباً بك</h3>
                <p>اختر سؤالاً لنبدأ نقاشاً حول مستقبل الاقتصاد الإبداعي في العالم العربي.</p>
                <div className="floating-chat__suggestions" aria-label="أسئلة مقترحة">
                  {suggestions.map((suggestion) => (
                    <button className="floating-chat__suggestion" type="button" key={suggestion} onClick={() => setQuestion(suggestion)}>
                      <span>{suggestion}</span>
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="floating-chat__conversation">
                <span className="floating-chat__eyebrow">سؤالك</span>
                <p className="floating-chat__message" role="status">{question}</p>
                <p className="floating-chat__notice">ستتوفر الإجابات عند ربط المساعد بالمصادر المعتمدة.</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

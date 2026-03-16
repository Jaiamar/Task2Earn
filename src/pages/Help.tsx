import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, HelpCircle, MessageCircle, FileText, ChevronDown, ChevronUp, Mail, Send, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import MobileLayout from '@/components/layout/MobileLayout';
import { toast } from 'sonner';

const faqs = [
  {
    question: 'How do I find jobs near me?',
    answer: 'Go to the Explore tab and use the distance filter to set your preferred range. Jobs within your selected radius will be displayed.',
  },
  {
    question: 'How does payment work?',
    answer: 'Payment is settled directly between the job provider and seeker, typically in cash after job completion.',
  },
  {
    question: 'Can I be both a seeker and provider?',
    answer: 'Yes! Use the role toggle on your home screen or profile to switch between finding jobs and posting them.',
  },
  {
    question: 'How do I cancel a job?',
    answer: 'Go to My Jobs, select the active job, and use the cancel option. Please cancel at least 1 hour before the scheduled time.',
  },
  {
    question: 'Is my information safe?',
    answer: 'We take privacy seriously. Your phone number is only shared with matched job providers/seekers. Visit the Safety Center for more details.',
  },
];

type ActivePanel = null | 'chat' | 'email' | 'report';

const Help: React.FC = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  // Chat state
  const [chatMessages, setChatMessages] = useState<{ from: 'user' | 'bot'; text: string }[]>([
    { from: 'bot', text: 'Hi! 👋 Welcome to Task2Earn support. How can I help you today?' },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Email state
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  // Report state
  const [reportCategory, setReportCategory] = useState('');
  const [reportDescription, setReportDescription] = useState('');

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { from: 'user', text: userMsg }]);
    setChatInput('');
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        from: 'bot', 
        text: "Thanks for reaching out! Our team will get back to you shortly. For urgent issues, email us at help@task2earn.com" 
      }]);
    }, 1000);
  };

  const handleSendEmail = () => {
    if (!emailSubject.trim() || !emailBody.trim()) {
      toast.error('Please fill in both subject and message');
      return;
    }
    toast.success('Email sent successfully!', { description: 'We\'ll respond within 24 hours.' });
    setEmailSubject('');
    setEmailBody('');
    setActivePanel(null);
  };

  const handleSubmitReport = () => {
    if (!reportCategory.trim() || !reportDescription.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Report submitted!', { description: 'We\'ll review and take action shortly.' });
    setReportCategory('');
    setReportDescription('');
    setActivePanel(null);
  };

  return (
    <MobileLayout showNav={false}>
      <div className="sticky top-0 z-10 glass border-b border-border/50 px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => activePanel ? setActivePanel(null) : navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display text-lg font-semibold text-foreground">
            {activePanel === 'chat' ? 'Live Chat' : activePanel === 'email' ? 'Email Support' : activePanel === 'report' ? 'Report an Issue' : 'Help & Support'}
          </h1>
        </div>
      </div>

      {/* Live Chat Panel */}
      {activePanel === 'chat' && (
        <div className="flex flex-col h-[calc(100vh-60px)]">
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                  msg.from === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-br-md' 
                    : 'bg-secondary text-secondary-foreground rounded-bl-md'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border/50 p-3 flex gap-2">
            <Input 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type your message..."
              onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
              className="flex-1"
            />
            <Button size="icon" onClick={handleSendChat}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Email Panel */}
      {activePanel === 'email' && (
        <div className="px-4 py-6 space-y-4">
          <Card className="p-4 border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Email Support</p>
                <p className="text-xs text-muted-foreground">help@task2earn.com</p>
              </div>
            </div>
            <div className="space-y-3">
              <Input 
                value={emailSubject} 
                onChange={(e) => setEmailSubject(e.target.value)} 
                placeholder="Subject" 
              />
              <Textarea 
                value={emailBody} 
                onChange={(e) => setEmailBody(e.target.value)} 
                placeholder="Describe your issue or question..." 
                rows={5}
              />
              <Button className="w-full" onClick={handleSendEmail}>
                <Send className="w-4 h-4 mr-2" />
                Send Email
              </Button>
            </div>
          </Card>

          <Card className="p-4 border-border/50">
            <p className="text-sm text-muted-foreground">
              You can also reach us directly at <span className="text-primary font-medium">help@task2earn.com</span> or call <span className="text-primary font-medium">+91 1800-TASK-2EARN</span>
            </p>
          </Card>
        </div>
      )}

      {/* Report Panel */}
      {activePanel === 'report' && (
        <div className="px-4 py-6 space-y-4">
          <Card className="p-4 border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Report an Issue</p>
                <p className="text-xs text-muted-foreground">Help us improve by reporting problems</p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Payment Issue', 'Safety Concern', 'App Bug', 'Other'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setReportCategory(cat)}
                      className={`p-2.5 rounded-xl text-sm font-medium border transition-all ${
                        reportCategory === cat 
                          ? 'border-primary bg-primary/10 text-primary' 
                          : 'border-border/50 text-muted-foreground hover:border-primary/50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <Textarea 
                value={reportDescription} 
                onChange={(e) => setReportDescription(e.target.value)} 
                placeholder="Please describe the issue in detail..." 
                rows={4}
              />
              <Button className="w-full" variant="destructive" onClick={handleSubmitReport}>
                <FileText className="w-4 h-4 mr-2" />
                Submit Report
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Main Help Page */}
      {!activePanel && (
        <div className="px-4 py-6 space-y-6">
          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3">
            <Card 
              className="p-4 text-center cursor-pointer hover:shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all border-border/50"
              onClick={() => setActivePanel('chat')}
            >
              <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-primary/10 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <p className="font-medium text-sm text-foreground">Live Chat</p>
              <p className="text-xs text-muted-foreground">Talk now</p>
            </Card>
            <Card 
              className="p-4 text-center cursor-pointer hover:shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all border-border/50"
              onClick={() => setActivePanel('email')}
            >
              <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-primary/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <p className="font-medium text-sm text-foreground">Email Us</p>
              <p className="text-xs text-muted-foreground">24hr reply</p>
            </Card>
            <Card 
              className="p-4 text-center cursor-pointer hover:shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all border-border/50"
              onClick={() => {
                window.location.href = 'tel:+911800TASK2EARN';
              }}
            >
              <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-primary/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <p className="font-medium text-sm text-foreground">Call Us</p>
              <p className="text-xs text-muted-foreground">Toll free</p>
            </Card>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
              Frequently Asked Questions
            </h2>
            <Card className="divide-y divide-border/50 overflow-hidden border-border/50">
              {faqs.map((faq, index) => (
                <div key={index}>
                  <button
                    className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/30 transition-colors"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <HelpCircle className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-medium text-sm text-foreground">{faq.question}</span>
                    </div>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-4 pb-4 pl-12">
                      <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </Card>
          </div>

          {/* Report */}
          <Card className="p-5 border-border/50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Report an Issue</h3>
                <p className="text-xs text-muted-foreground">Something went wrong? Let us know.</p>
              </div>
            </div>
            <Button variant="outline" className="w-full border-border/50" onClick={() => setActivePanel('report')}>
              Submit a Report
            </Button>
          </Card>
        </div>
      )}
    </MobileLayout>
  );
};

export default Help;

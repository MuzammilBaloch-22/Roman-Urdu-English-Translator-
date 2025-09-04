import { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Languages, Sparkles, Zap, Globe } from 'lucide-react';

const Index = () => {
  useEffect(() => {
    // Load the Flowise chatbot script exactly as provided
    const script = document.createElement('script');
    script.type = 'module';
    script.innerHTML = `
      import Chatbot from "https://cdn.jsdelivr.net/npm/flowise-embed/dist/web.js"
      Chatbot.init({
          chatflowid: "55f4dd18-28d9-4b27-ad84-f32f997cc337",
          apiHost: "https://cloud.flowiseai.com",
          theme: {
              button: {
                  backgroundColor: '#16a34a',
                  right: 20,
                  bottom: 20,
                  size: 52,
                  dragAndDrop: true,
                  iconColor: 'white',
                  customIconSrc: 'https://cdn.iconscout.com/icon/premium/png-256-thumb/urdu-translator-icon-svg-png-download-3351564.png?f=webp',
                  autoWindowOpen: {
                      autoOpen: true,
                      openDelay: 2,
                      autoOpenOnMobile: false
                  }
              },
              chatWindow: {
                  showTitle: true,
                  showAgentMessages: false,
                  title: 'Roman Urdu → English Translator',
                  titleAvatarSrc: 'https://cdn.iconscout.com/icon/premium/png-256-thumb/urdu-translator-icon-svg-png-download-3351564.png?f=webp',
                  welcomeMessage: '👋 Assalam o Alaikum! Welcome to Muzammil Baloch\\'s Translator.\\n✍️ Type in Roman Urdu and get an instant English translation.',
                  errorMessage: '⚠️ Sorry, something went wrong. Please try again.',
                  backgroundColor: '#f9fafb',
                  height: 550,
                  width: 420,
                  fontSize: 16,
                  starterPrompts: [
                     
                  ],
                  starterPromptFontSize: 15,
                  clearChatOnReload: false,
                  renderHTML: true,
                  botMessage: {
                      backgroundColor: '#e0f7f4',
                      textColor: '#064e3b',
                      showAvatar: true,
                      avatarSrc: 'https://cdn-icons-png.flaticon.com/512/4712/4712109.png'
                  },
                  userMessage: {
                      backgroundColor: '#16a34a',
                      textColor: '#ffffff',
                      showAvatar: true,
                      avatarSrc: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
                  },
                  textInput: {
                      placeholder: 'Type to get instant translation...',
                      backgroundColor: '#ffffff',
                      textColor: '#303235',
                      sendButtonColor: '#16a34a',
                      maxChars: 200,
                      maxCharsWarningMessage: '⚠️ Limit exceeded. Please type under 200 characters.',
                      autoFocus: true
                  },
                  footer: {
                      textColor: '#303235',
                      text: 'Made with ❤️ by',
                      company: 'Muzammil Baloch',
                      companyLink: 'https://www.linkedin.com/in/muzammil-baloch-0902612a5/'
                  }
              }
          }
      })
    `;
    document.head.appendChild(script);

    return () => {
      // Cleanup script on unmount
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen ai-gradient relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl float-animation" />
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-accent-glow/10 rounded-full blur-3xl float-animation" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-primary-glow/15 rounded-full blur-2xl float-animation" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="pt-8 pb-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center mb-4 fade-in-up">
              <Badge variant="secondary" className="glass-effect text-primary font-semibold">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Translation
              </Badge>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="container mx-auto px-4 py-12">
          <div className="text-center max-w-4xl mx-auto">
            {/* Main Headline */}
            <div className="fade-in-up mb-8">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-glow to-accent-glow bg-clip-text text-transparent">
                Roman Urdu → English
                <span className="block text-4xl md:text-6xl mt-2">AI Translator</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                Experience seamless translation with cutting-edge AI technology.
                <br />
                <span className="text-primary font-semibold">Type in Roman Urdu, get instant English results.</span>
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Card className="glass-effect p-6 hover:glow-effect transition-all duration-300 group">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Zap className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Instant Translation</h3>
                  <p className="text-muted-foreground">Lightning-fast AI processing for real-time results</p>
                </div>
              </Card>

              <Card className="glass-effect p-6 hover:glow-effect transition-all duration-300 group">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Languages className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Smart Context</h3>
                  <p className="text-muted-foreground">Advanced AI understands context and nuances</p>
                </div>
              </Card>

              <Card className="glass-effect p-6 hover:glow-effect transition-all duration-300 group">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Globe className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Cultural Bridge</h3>
                  <p className="text-muted-foreground">Connecting cultures through seamless translation</p>
                </div>
              </Card>
            </div>

            {/* Call to Action */}
            <div className="fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="glass-effect rounded-2xl p-8 mb-8 pulse-glow">
                <div className="flex items-center justify-center mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 pulse-glow">
                      <Languages className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-4">Ready to Start Translating?</h2>
                <p className="text-muted-foreground mb-6">
                  Click the floating chat button to open the AI translator and start your conversation.
                  <br />
                  <span className="text-primary font-medium">The chat will open automatically in 2 seconds!</span>
                </p>
                <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
                  <span className="px-3 py-1 bg-primary/10 rounded-full">💬 Natural Conversations</span>
                  <span className="px-3 py-1 bg-primary/10 rounded-full">⚡ Instant Results</span>
                  <span className="px-3 py-1 bg-primary/10 rounded-full">🎯 High Accuracy</span>
                </div>
              </div>
            </div>

            {/* Sample Translations */}
            <div className="fade-in-up" style={{ animationDelay: '0.6s' }}>
              <h3 className="text-xl font-semibold mb-6 text-center">Try These Examples:</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="glass-effect p-4 rounded-lg hover:glow-effect transition-all duration-300">
                  <p className="text-primary font-medium">"Main theek hoon"</p>
                  <p className="text-muted-foreground text-sm mt-1">→ "I am fine"</p>
                </div>
                <div className="glass-effect p-4 rounded-lg hover:glow-effect transition-all duration-300">
                  <p className="text-primary font-medium">"Mujhe coding pasand hai"</p>
                  <p className="text-muted-foreground text-sm mt-1">→ "I like coding"</p>
                </div>
                <div className="glass-effect p-4 rounded-lg hover:glow-effect transition-all duration-300">
                  <p className="text-primary font-medium">"Tum kahan ja rahe ho?"</p>
                  <p className="text-muted-foreground text-sm mt-1">→ "Where are you going?"</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8">
          <div className="text-center fade-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="glass-effect rounded-lg p-6 inline-block">
              <p className="text-muted-foreground mb-2">
              ⚡ AI-Powered Translation • Built by<span className="text-red-500 animate-pulse"></span> {' '}
                <a 
                  href="https://www.linkedin.com/in/muzammil-baloch-0902612a5/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:text-primary-glow transition-colors underline"
                >
                  Muzammil Baloch 
                </a>
              </p>
              <p className="text-sm text-muted-foreground">
                Bridging languages with AI • Connecting cultures through technology
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
export default Index;

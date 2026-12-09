import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { blogPosts, BlogPost } from '../data/blogData';
import logo from 'figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png';

interface BlogPostPageProps {
  postId: string;
  onBack: () => void;
}

// Simple markdown parser component
function MarkdownContent({ content }: { content: string }) {
  const lines = content.split('\n');
  
  return (
    <div className="space-y-6">
      {lines.map((line, index) => {
        // Heading 1
        if (line.startsWith('# ')) {
          return (
            <h1 key={index} className="text-5xl font-bold text-white mb-8 mt-12" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              {line.replace('# ', '')}
            </h1>
          );
        }
        
        // Heading 2
        if (line.startsWith('## ')) {
          return (
            <h2 key={index} className="text-4xl font-bold text-white mb-6 mt-10" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              {line.replace('## ', '')}
            </h2>
          );
        }
        
        // Heading 3
        if (line.startsWith('### ')) {
          return (
            <h3 key={index} className="text-3xl font-bold text-white mb-4 mt-8" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              {line.replace('### ', '')}
            </h3>
          );
        }
        
        // Heading 4
        if (line.startsWith('#### ')) {
          return (
            <h4 key={index} className="text-2xl font-bold text-white mb-4 mt-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              {line.replace('#### ', '')}
            </h4>
          );
        }
        
        // Bold links
        if (line.includes('**[') && line.includes('](') && line.includes(')**')) {
          const parts = line.split(/(\*\*\[[^\]]+\]\([^)]+\)\*\*)/g);
          return (
            <p key={index} className="text-[#CCCCCC] text-xl leading-relaxed mb-6">
              {parts.map((part, i) => {
                const linkMatch = part.match(/\*\*\[([^\]]+)\]\(([^)]+)\)\*\*/);
                if (linkMatch) {
                  return (
                    <a 
                      key={i}
                      href={linkMatch[2]} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#B91C1C] hover:underline font-bold"
                    >
                      {linkMatch[1]}
                    </a>
                  );
                }
                return <span key={i}>{part}</span>;
              })}
            </p>
          );
        }
        
        // Regular links
        if (line.includes('[') && line.includes('](') && line.includes(')')) {
          const parts = line.split(/(\[[^\]]+\]\([^)]+\))/g);
          return (
            <p key={index} className="text-[#CCCCCC] text-xl leading-relaxed mb-6">
              {parts.map((part, i) => {
                const linkMatch = part.match(/\[([^\]]+)\]\(([^)]+)\)/);
                if (linkMatch) {
                  return (
                    <a 
                      key={i}
                      href={linkMatch[2]} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#B91C1C] hover:underline font-bold"
                    >
                      {linkMatch[1]}
                    </a>
                  );
                }
                return <span key={i}>{part}</span>;
              })}
            </p>
          );
        }
        
        // Bold text
        if (line.includes('**')) {
          const parts = line.split(/(\*\*[^*]+\*\*)/g);
          return (
            <p key={index} className="text-[#CCCCCC] text-xl leading-relaxed mb-6">
              {parts.map((part, i) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                  return <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong>;
                }
                return <span key={i}>{part}</span>;
              })}
            </p>
          );
        }
        
        // List items
        if (line.startsWith('- ')) {
          return (
            <li key={index} className="text-[#CCCCCC] text-xl leading-relaxed mr-6">
              {line.replace('- ', '')}
            </li>
          );
        }
        
        // Code blocks
        if (line.startsWith('```')) {
          return null; // Skip code block markers for now
        }
        
        // Horizontal rule
        if (line === '---') {
          return <hr key={index} className="border-[#2A2A2A] my-12" />;
        }
        
        // Empty lines
        if (line.trim() === '') {
          return <div key={index} className="h-2"></div>;
        }
        
        // Regular paragraphs
        return (
          <p key={index} className="text-[#CCCCCC] text-xl leading-relaxed mb-6">
            {line}
          </p>
        );
      })}
    </div>
  );
}

export function BlogPostPage({ postId, onBack }: BlogPostPageProps) {
  const post = blogPosts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">المقال غير وجود</h2>
          <button onClick={onBack} className="text-[#B91C1C] hover:underline">
            العودة للمدونة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="text-[#B91C1C] font-bold text-lg hover:underline">
                ← العودة للمدونة
              </button>
              <img src={logo} alt="GHERAISSA AUTO" className="h-10" />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[500px] overflow-hidden">
        <ImageWithFallback
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-4 py-2 bg-[#B91C1C] text-white text-sm font-bold rounded-lg mb-4">
              {post.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-[#CCCCCC]">
              <span>✍️ {post.author}</span>
              <span>📅 {post.date}</span>
              <span>⏱️ {post.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="text-[#CCCCCC] leading-relaxed space-y-6">
              <MarkdownContent content={post.content} />
            </div>
          </motion.div>

          {/* Share Section */}
          <div className="mt-16 pt-8 border-t border-[#2A2A2A]">
            <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]">
              <h3 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                شارك هذا المقال
              </h3>
              <div className="flex gap-4">
                <button className="flex-1 px-6 py-4 bg-[#0A0A0A] text-white rounded-xl border border-[#2A2A2A] hover:border-[#B91C1C] transition-all">
                  🐦 Twitter
                </button>
                <button className="flex-1 px-6 py-4 bg-[#0A0A0A] text-white rounded-xl border border-[#2A2A2A] hover:border-[#B91C1C] transition-all">
                  💼 LinkedIn
                </button>
                <button className="flex-1 px-6 py-4 bg-[#0A0A0A] text-white rounded-xl border border-[#2A2A2A] hover:border-[#B91C1C] transition-all">
                  📘 Facebook
                </button>
              </div>
            </div>
          </div>

          {/* Author Bio */}
          <div className="mt-8">
            <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-full bg-[#B91C1C] flex items-center justify-center text-white text-3xl font-bold">
                  HD
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                    {post.author}
                  </h3>
                  <p className="text-[#999999] leading-relaxed mb-4">
                    فريق متخصص في تطوير التطبيقات والحلول البرمجية المبتكرة. نعمل على تحويل الأفكار إلى منتجات رقمية ناجحة.
                  </p>
                  <a 
                    href="https://hoskadev.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#B91C1C] hover:underline font-bold"
                  >
                    زيارة موقع Hoska Dev →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-12 text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            مقالات ذات صلة
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.filter(p => p.id !== postId).slice(0, 2).map((relatedPost, i) => (
              <motion.article
                key={relatedPost.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                onClick={onBack}
                className="bg-[#0A0A0A] rounded-2xl overflow-hidden border border-[#2A2A2A] hover:border-[#B91C1C] transition-all cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#B91C1C] transition-colors">
                    {relatedPost.title}
                  </h3>
                  <p className="text-[#999999] line-clamp-2">
                    {relatedPost.excerpt}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              تريد تطوير مشروع مماثل؟
            </h2>
            <p className="text-xl text-[#999999] mb-8">
              فريق 
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#B91C1C] hover:underline mx-2">
                Hoska Dev
              </a>
              جاهز لمساعدتك في تحويل فكرتك إلى واقع
            </p>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-10 py-5 bg-[#B91C1C] text-white font-bold text-xl rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/40"
            >
              تواصل معنا الآن
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] border-t border-[#2A2A2A] py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#666666]">
            © 2026 GHERAISSA AUTO. تم التطوير بواسطة 
            <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#B91C1C] hover:underline mx-1">
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
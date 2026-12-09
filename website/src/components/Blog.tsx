import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { blogPosts } from '../data/blogData';
import logo from 'figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png';

interface BlogProps {
  onBack: () => void;
  onPostClick: (postId: string) => void;
}

export function Blog({ onBack, onPostClick }: BlogProps) {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="text-[#B91C1C] font-bold text-lg hover:underline">
                ← العودة
              </button>
              <img src={logo} alt="GHERAISSA AUTO" className="h-10" />
            </div>
            <div className="text-white font-bold text-xl" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              المدونة التقنية
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-[#1A1A1A] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              مدونة التقنية
            </h1>
            <p className="text-2xl text-[#999999] max-w-3xl mx-auto">
              اكتشف كيف طورنا GHERAISSA AUTO باستخدام أحدث التقنيات مع فريق 
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#B91C1C] hover:underline mx-2">
                Hoska Dev
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                onClick={() => onPostClick(post.id)}
                className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-[#2A2A2A] hover:border-[#B91C1C] transition-all cursor-pointer group"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-4 py-2 bg-[#B91C1C] text-white text-sm font-bold rounded-lg">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-[#666666] mb-4">
                    <span>✍️ {post.author}</span>
                    <span>📅 {post.date}</span>
                    <span>⏱️ {post.readTime}</span>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-4 group-hover:text-[#B91C1C] transition-colors" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                    {post.title}
                  </h2>

                  <p className="text-[#999999] leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-[#B91C1C] font-bold group-hover:underline">
                      اقرأ المزيد ←
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              تريد تطوير تطبيق مثل GHERAISSA AUTO؟
            </h2>
            <p className="text-xl text-[#999999] mb-8">
              تواصل مع فريق 
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#B91C1C] hover:underline mx-2">
                Hoska Dev
              </a>
              لتحويل فكرتك إلى واقع
            </p>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-10 py-5 bg-[#B91C1C] text-white font-bold text-xl rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/40"
            >
              تواصل مع Hoska Dev
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A] py-12">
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
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
import logo from 'figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
  onContact: () => void;
}

export function LandingPage({ onGetStarted, onBlog, onContact }: LandingPageProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="GHERAISSA AUTO" className="h-12" />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('services')} className="text-white hover:text-[#B91C1C] transition-all">
                الخدمات
              </button>
              <button onClick={() => scrollToSection('features')} className="text-white hover:text-[#B91C1C] transition-all">
                المميزات
              </button>
              <button onClick={() => scrollToSection('reviews')} className="text-white hover:text-[#B91C1C] transition-all">
                آراء العملاء
              </button>
              <button onClick={onBlog} className="text-white hover:text-[#B91C1C] transition-all">
                المدونة
              </button>
              <button onClick={onContact} className="text-white hover:text-[#B91C1C] transition-all">
                تواصل معنا
              </button>
              <button onClick={onGetStarted} className="px-6 py-3 bg-[#B91C1C] text-white font-bold rounded-xl hover:bg-[#991B1B] transition-all">
                ابدأ الآن
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758646944074-06d6b5f681c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/70 to-[#0A0A0A]"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              خدمة فتح السيارات
              <br />
              <span className="text-[#B91C1C]">في دقائق</span>
            </h1>
            <p className="text-2xl text-[#CCCCCC] mb-12 max-w-3xl mx-auto leading-relaxed">
              خدمة احترافية متنقلة تصل إليك أينما كنت - فتح السيارات المقفلة، برمجة المفاتيح، وإصلاح أنظمة القفل
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button onClick={onGetStarted} className="px-10 py-5 bg-[#B91C1C] text-white font-bold text-xl rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/40">
                ابدأ الآن
              </button>
              <button onClick={() => scrollToSection('download')} className="px-10 py-5 bg-[#1A1A1A] text-white font-bold text-xl rounded-xl hover:bg-[#2A2A2A] transition-all border-2 border-[#2A2A2A]">
                حمل التطبيق
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '50,000+', label: 'عميل سعيد' },
              { number: '99.9%', label: 'معدل النجاح' },
              { number: '15', label: 'دقيقة متوسط الوصول' },
              { number: '24/7', label: 'خدمة على مدار الساعة' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-[#B91C1C] mb-3">{stat.number}</div>
                <div className="text-xl text-[#999999]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              خدماتنا المتميزة
            </h2>
            <p className="text-xl text-[#999999] max-w-3xl mx-auto">
              نقدم مجموعة شاملة من خدمات السيارات المتنقلة بأعلى معايير الجودة والاحترافية
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'فتح السيارات المقفلة',
                desc: 'فتح احترافي لجميع أنواع السيارات دون أي ضرر',
                icon: '🔓',
                image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
              },
              {
                title: 'برمجة المفاتيح',
                desc: 'برمجة مفاتيح ذكية لجميع الماركات والموديلات',
                icon: '🔑',
                image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
              },
              {
                title: 'إصلاح أنظمة القفل',
                desc: 'صيانة وإصلاح شامل لجميع أنظمة القفل الإلكترونية',
                icon: '⚙️',
                image: 'https://images.unsplash.com/photo-1487088678257-3a541e6e3922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-[#1A1A1A] rounded-3xl overflow-hidden border border-[#2A2A2A] hover:border-[#B91C1C] transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-6xl">{service.icon}</div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                    {service.title}
                  </h3>
                  <p className="text-[#999999] leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <button className="text-[#B91C1C] font-bold hover:underline">
                    اعرف المزيد ←
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              لماذا تختار GHERAISSA AUTO؟
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: '⚡', title: 'استجابة فورية', desc: 'نصل إليك في أقل من 15 دقيقة في حالات الطوارئ' },
              { icon: '🔒', title: 'أمان وخصوصية', desc: 'فنيون معتمدون وموثوقون مع ضمان كامل على الخدمة' },
              { icon: '💰', title: 'أسعار منافسة', desc: 'أسعار شفافة وواضحة بدون رسوم خفية' },
              { icon: '📱', title: 'تتبع مباشر', desc: 'تتبع موقع الفني في الوقت الفعلي عبر التطبيق' },
              { icon: '⭐', title: 'خدمة متميزة', desc: 'تقييم 4.9/5 من أكثر من 10,000 عميل' },
              { icon: '🛠️', title: 'معدات حديثة', desc: 'استخدام أحدث التقنيات والأدوات المتخصصة' }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#0A0A0A] rounded-2xl p-8 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-[#999999] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              ماذا يقول عملاؤنا؟
            </h2>
            <p className="text-xl text-[#999999]">
              آراء حقيقية من عملاء استخدموا خدماتنا
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'محمد العتيبي',
                rating: 5,
                text: 'خدمة ممتازة وسريعة! كانت سيارتي مقفلة في موقف بعيد والفني وصل في أقل من 10 دقائق. احترافية عالية!',
                date: '10 مارس 2026'
              },
              {
                name: 'سارة الأحمد',
                rating: 5,
                text: 'تجربة رائعة من البداية للنهاية. التطبيق سهل الاستخدام والتتبع المباشر ميزة رائعة. أنصح بشدة!',
                date: '15 مارس 2026'
              },
              {
                name: 'عبدالله السالم',
                rating: 5,
                text: 'أفضل خدمة فتح سيارات جربتها. الفني كان محترف جداً وحل المشكلة بسرعة. السعر كان معقول أيضاً.',
                date: '20 مارس 2026'
              }
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-2xl text-yellow-500">★</span>
                  ))}
                </div>
                <p className="text-[#CCCCCC] text-lg leading-relaxed mb-6">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold">{review.name}</h4>
                    <p className="text-[#666666] text-sm">{review.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                حمل التطبيق الآن
              </h2>
              <p className="text-xl text-[#999999] mb-8 leading-relaxed">
                احصل على خدمة فتح السيارات بلمسة واحدة. التطبيق متوفر على iOS و Android
              </p>
              <div className="flex gap-4 flex-wrap">
                <button className="px-8 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] hover:border-[#B91C1C] transition-all flex items-center gap-3">
                  <span className="text-3xl">🍎</span>
                  <div className="text-right">
                    <div className="text-xs text-[#999999]">متوفر على</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </button>
                <button className="px-8 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] hover:border-[#B91C1C] transition-all flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  <div className="text-right">
                    <div className="text-xs text-[#999999]">متوفر على</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative h-[600px] flex items-center justify-center">
                <div className="w-[300px] h-[600px] bg-[#0A0A0A] rounded-[3rem] border-8 border-[#2A2A2A] shadow-2xl overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[#B91C1C]/20 to-transparent flex items-center justify-center">
                    <div className="text-center">
                      <img src={logo} alt="App" className="w-32 mx-auto mb-4" />
                      <div className="text-white font-bold text-xl">GHERAISSA AUTO</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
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
            <h2 className="text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              جاهز للبدء؟
            </h2>
            <p className="text-xl text-[#999999] mb-10">
              انضم لآلاف العملاء الذين يثقون بخدماتنا يومياً
            </p>
            <button onClick={onGetStarted} className="px-12 py-6 bg-[#B91C1C] text-white font-bold text-2xl rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/40">
              ابدأ الآن مجاناً
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] border-t border-[#2A2A2A] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img src={logo} alt="GHERAISSA AUTO" className="h-12 mb-4" />
              <p className="text-[#999999]">
                خدمة فتح السيارات الاحترافية المتنقلة
              </p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">روابط سريعة</h3>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('services')} className="block text-[#999999] hover:text-[#B91C1C]">الخدمات</button>
                <button onClick={onBlog} className="block text-[#999999] hover:text-[#B91C1C]">المدونة</button>
                <button onClick={onContact} className="block text-[#999999] hover:text-[#B91C1C]">تواصل معنا</button>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">تواصل معنا</h3>
              <div className="space-y-2 text-[#999999]">
                <p>📞 +966 50 123 4567</p>
                <p>📧 info@gheraissa.shop</p>
                <p>📍 الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">طورنا بواسطة</h3>
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#B91C1C] hover:underline font-bold text-lg">
                Hoska Dev
              </a>
              <p className="text-[#999999] mt-2">
                شركة متخصصة في تطوير التطبيقات والحلول البرمجية
              </p>
            </div>
          </div>
          <div className="border-t border-[#2A2A2A] pt-8 text-center text-[#666666]">
            <p>© 2026 GHERAISSA AUTO. جميع الحقوق محفوظة.</p>
            <p className="mt-2">
              تم التطوير بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#B91C1C] hover:underline">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
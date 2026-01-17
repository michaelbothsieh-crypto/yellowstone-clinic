import Image from "next/image";
import { Phone, Calendar, MapPin, Clock, Activity, Heart, Brain, Zap, ArrowRight, UserPlus } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50 text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-primary/10">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-10 h-10 overflow-hidden rounded-lg shadow-sm group-hover:shadow-md transition-shadow duration-300">
              <Image src="/images/logo.png" alt="黃石健康診所 Logo" fill className="object-cover" />
            </div>
            <h1 className="text-2xl font-bold text-primary tracking-tight group-hover:text-teal-700 transition-colors">黃石健康診所</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-slate-600 font-medium tracking-wide">
            <a href="#about" className="hover:text-primary transition-colors text-sm uppercase tracking-wider relative group">
              最新消息
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span>
            </a>
            <a href="#services" className="hover:text-primary transition-colors text-sm uppercase tracking-wider relative group">
              專業服務
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span>
            </a>
            <a href="#team" className="hover:text-primary transition-colors text-sm uppercase tracking-wider relative group">
              專業團隊
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span>
            </a>
            <a href="#contact" className="hover:text-primary transition-colors text-sm uppercase tracking-wider relative group">
              聯絡資訊
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span>
            </a>
          </nav>
          <a
            href="#contact"
            className="px-6 py-2.5 bg-primary text-white rounded-full font-semibold shadow-lg shadow-teal-900/10 hover:bg-teal-700 hover:shadow-teal-900/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            預約諮詢
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Clinic Reception"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-950/80 via-teal-900/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/90 text-white text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm shadow-sm">
              即將為您服務 · Coming Late 2025
            </div>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6 drop-shadow-lg">
              守護您的健康<br />
              <span className="text-amber-400">從心出發</span>
            </h2>
            <p className="text-xl md:text-2xl text-teal-50 mb-10 max-w-2xl font-light leading-relaxed drop-shadow-md">
              位於板橋黃石市場新建大樓，打造頂級物理治療與復健醫學中心。
              我們以溫暖的關懷與先進的設備，為您提供最專業的健康守護。
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a href="#services" className="px-8 py-4 bg-secondary hover:bg-amber-600 text-white text-lg rounded-full font-bold transition-all shadow-xl shadow-amber-900/20 hover:shadow-amber-900/30 transform hover:-translate-y-1 flex items-center justify-center gap-2">
                探索服務 <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#team" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 text-lg rounded-full font-bold transition-all flex items-center justify-center gap-2">
                人才招募中 <UserPlus className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar - Float Up Style */}
      <div className="relative z-20 -mt-24 px-4">
        <div className="container mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden md:flex divide-y md:divide-y-0 md:divide-x divide-gray-100 max-w-5xl">
          <div className="flex-1 p-8 flex items-center gap-5 hover:bg-slate-50 transition-colors group">
            <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">預約專線</p>
              <p className="font-bold text-2xl text-slate-800 tracking-tight">02-2249-0088</p>
              <p className="text-xs text-primary font-medium mt-1">分機 1636</p>
            </div>
          </div>
          <div className="flex-1 p-8 flex items-center gap-5 hover:bg-slate-50 transition-colors group">
            <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">服務時間</p>
              <p className="font-bold text-xl text-slate-800">週一至週六</p>
              <p className="text-sm text-slate-500 mt-1">08:00 - 21:30 (籌備中)</p>
            </div>
          </div>
          <div className="flex-1 p-8 flex items-center gap-5 hover:bg-slate-50 transition-colors group">
            <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">診所位置</p>
              <p className="font-bold text-lg text-slate-800 leading-tight">板橋區黃石市場<br />新建大樓 5樓</p>
              <p className="text-xs text-primary font-medium mt-1">近捷運府中站</p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest News Section */}
      <section id="about" className="py-20 bg-stone-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h3 className="text-secondary font-bold tracking-[0.2em] uppercase mb-2 text-sm">Latest News</h3>
              <h2 className="text-3xl font-bold text-slate-900 font-serif">最新動態</h2>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-teal-700 transition-colors">
              更多消息 <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all group cursor-pointer border border-slate-100">
              <span className="inline-block px-3 py-1 bg-teal-50 text-primary text-xs font-bold rounded-full mb-4">診所公告</span>
              <p className="text-slate-400 text-xs mb-2">2026.01.10</p>
              <h4 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-primary transition-colors">黃石市場新建大樓落成</h4>
              <p className="text-slate-600 text-sm line-clamp-3">
                萬眾矚目的板橋黃石市場改建工程已順利完工！本診所榮幸進駐全新大樓 5 樓，將為居民帶來嶄新的醫療體驗。
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all group cursor-pointer border border-slate-100">
              <span className="inline-block px-3 py-1 bg-amber-50 text-secondary text-xs font-bold rounded-full mb-4">人才招募</span>
              <p className="text-slate-400 text-xs mb-2">2026.01.05</p>
              <h4 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-secondary transition-colors">擴大徵才：物理治療師</h4>
              <p className="text-slate-600 text-sm line-clamp-3">
                誠徵具熱忱的物理治療師加入我們的團隊！提供優渥薪資與完整教育訓練，歡迎有志一同的夥伴投遞履歷。
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all group cursor-pointer border border-slate-100">
              <span className="inline-block px-3 py-1 bg-teal-50 text-primary text-xs font-bold rounded-full mb-4">健康衛教</span>
              <p className="text-slate-400 text-xs mb-2">2025.12.20</p>
              <h4 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-primary transition-colors">冬季關節保養講座預告</h4>
              <p className="text-slate-600 text-sm line-clamp-3">
                天氣轉涼，關節卡卡怎麼辦？我們將於開幕前夕舉辦一系列社區健康講座，敬請密切關注最新消息。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with Spirit BG */}
      <section id="services" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src="/images/bg-spirit.png" alt="Background" fill className="object-cover" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h3 className="text-secondary font-bold tracking-[0.2em] uppercase mb-4 text-sm">Our Services</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 font-serif">專業復健醫學中心</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              我們專注於提供全方位的物理治療與復健服務，結合最新醫療科技與專業治療團隊，為您量身打造康復計畫。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={<Activity />}
              title="骨科物理治療"
              desc="針對骨折術後、運動傷害、關節退化等問題，提供專業評估與個別化治療。"
            />
            <ServiceCard
              icon={<Brain />}
              title="兒童物理/語言治療"
              desc="專為發展遲緩或特殊需求兒童設計的早期療育與復健計畫。"
            />
            <ServiceCard
              icon={<Zap />}
              title="震波治療 (自費)"
              desc="非侵入性治療，有效改善慢性肌腱炎、足底筋膜炎等頑固疼痛。"
              highlight
            />
            <ServiceCard
              icon={<Heart />}
              title="徒手治療 (自費)"
              desc="由資深治療師進行關節鬆動、筋膜放鬆，精準緩解深層問題。"
              highlight
            />
            <ServiceCard
              icon={<Activity />}
              title="電療與熱療"
              desc="運用干擾波、超音波等物理因子，促進血液循環，緩解急性與慢性疼痛。"
            />
            <ServiceCard
              icon={<UserPlus />}
              title="健康代餐管理"
              desc="結合營養諮詢，提供科學化的飲食建議與管理方案。"
            />
          </div>
        </div>
      </section>

      {/* Recruitment / Team Section (Truthful approach) */}
      <section id="team" className="py-24 bg-teal-900 text-white relative">
        <div className="absolute inset-0 bg-teal-950/50"></div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
              <Image src="/images/service.png" alt="Professional Therapy Room" width={800} height={600} className="object-cover" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-xl text-slate-900 shadow-lg">
                <p className="font-bold text-xl mb-1">頂級治療環境</p>
                <p className="text-slate-600 text-sm">配備先進復健器材與隱私診療空間</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight">
              專業團隊<br /><span className="text-amber-400">招募籌備中</span>
            </h2>
            <p className="text-teal-100 text-lg leading-relaxed">
              黃石健康診所即將於 2025 年底盛大開幕。我們正在組建一支充滿熱情與專業的醫療團隊，致力於為板橋地區居民提供最高品質的復健服務。
            </p>

            <ul className="space-y-4">
              <li className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-teal-900">PT</div>
                <div>
                  <h4 className="font-bold text-lg">物理治療師團隊</h4>
                  <p className="text-teal-200 text-sm">具備國家高考證照，專精骨科與神經復健</p>
                </div>
              </li>
              <li className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-teal-900">ST</div>
                <div>
                  <h4 className="font-bold text-lg">語言治療師團隊</h4>
                  <p className="text-teal-200 text-sm">專注兒童語言發展與溝通障礙治療</p>
                </div>
              </li>
            </ul>

            <div className="pt-4">
              <a href="#contact" className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-bold tracking-wider uppercase transition-colors group">
                加入我們 <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-secondary font-bold tracking-[0.2em] uppercase mb-4 text-sm">Contact Us</h3>
            <h2 className="text-4xl font-bold text-slate-900 font-serif">聯絡與預約</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-stone-50 rounded-3xl p-8 md:p-12 shadow-inner">
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-800">期待您的蒞臨</h3>
              <p className="text-slate-600 leading-relaxed">
                無論您有復健需求或健康諮詢，歡迎透過電話與我們聯繫。我們的專業團隊將竭誠為您服務。
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="font-bold text-slate-900">診所地址</p>
                    <p className="text-slate-600">新北市板橋區後菜園街 (黃石市場新建大樓 5樓)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="font-bold text-slate-900">聯絡電話</p>
                    <p className="text-slate-600">02-2249-0088 (分機 1636)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="font-bold text-slate-900">門診時間</p>
                    <p className="text-slate-600">週一至週六 08:00 - 21:30</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[400px] bg-slate-200 rounded-2xl overflow-hidden relative group">
              {/* Decorative Map Placeholder */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors"></div>
              <div className="absolute bg-white px-6 py-4 rounded-xl shadow-lg bottom-6 left-6 z-10">
                <p className="font-bold text-primary flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Google Maps
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8">
            <h4 className="text-2xl font-bold text-white mb-2 font-serif">黃石健康診所</h4>
            <p className="text-sm tracking-widest uppercase opacity-60">Yellowstone Health Clinic</p>
          </div>
          <p className="max-w-md mx-auto mb-8 text-sm leading-relaxed opacity-70">
            致力於成為社區最信賴的健康守護者，提供全人、全家、全社區的優質醫療服務。
          </p>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-slate-700 to-transparent mx-auto mb-8"></div>
          <p className="text-sm opacity-50">&copy; {new Date().getFullYear()} 黃石健康診所. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, desc, highlight = false }: { icon: React.ReactNode, title: string, desc: string, highlight?: boolean }) {
  return (
    <div className={`p-8 rounded-3xl border transition-all duration-300 group hover:-translate-y-2 ${highlight
        ? 'bg-gradient-to-br from-teal-50 to-white border-teal-100 hover:shadow-xl hover:shadow-teal-900/10'
        : 'bg-white border-slate-100 hover:border-amber-100 hover:shadow-xl hover:shadow-amber-900/10'
      }`}>
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${highlight ? 'bg-primary text-white' : 'bg-amber-50 text-secondary group-hover:bg-secondary group-hover:text-white'
        }`}>
        <div className="[&>svg]:w-8 [&>svg]:h-8">{icon}</div>
      </div>
      <h4 className="text-xl font-bold text-slate-900 mb-3">{title}</h4>
      <p className="text-slate-600 leading-relaxed text-sm">{desc}</p>
    </div>
  )
}

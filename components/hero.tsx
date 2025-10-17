"use client"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000037494.JPG-xAiW79Jipm1h7MD0rlBRWnBDH1xjt5.jpeg)",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Vũ Quy Event</h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-100 text-balance">
          Tạo nên những khoảnh khắc đáng nhớ với thiết kế sự kiện sang trọng và chuyên nghiệp
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="px-8 py-3 bg-[#D4A574] text-[#1B5E5E] rounded-lg hover:bg-[#E8D5C4] transition font-bold text-lg">
            Khám phá ngay
          </button>
          <button className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white/10 transition font-bold text-lg">
            Liên hệ tư vấn
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

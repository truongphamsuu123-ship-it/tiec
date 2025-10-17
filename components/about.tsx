export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000036777.JPG-zAxr7WU4zKdPg50LmejIlijQZ3q7as.jpeg"
              alt="Vũ Quy Event"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-[#1B5E5E] mb-6">Về Vũ Quy Event</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Với hơn 10 năm kinh nghiệm trong lĩnh vực tổ chức sự kiện, Vũ Quy Event tự hào là đơn vị hàng đầu trong
              việc tạo nên những sự kiện đáng nhớ.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Chúng tôi chuyên tổ chức đám cưới, tiệc công ty, sự kiện kỷ niệm với thiết kế độc đáo, sang trọng và phù
              hợp với từng khách hàng.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-[#F5F0EB] rounded-lg">
                <p className="text-3xl font-bold text-[#D4A574]">500+</p>
                <p className="text-sm text-gray-600">Sự kiện thành công</p>
              </div>
              <div className="text-center p-4 bg-[#F5F0EB] rounded-lg">
                <p className="text-3xl font-bold text-[#D4A574]">98%</p>
                <p className="text-sm text-gray-600">Khách hài lòng</p>
              </div>
              <div className="text-center p-4 bg-[#F5F0EB] rounded-lg">
                <p className="text-3xl font-bold text-[#D4A574]">24/7</p>
                <p className="text-sm text-gray-600">Hỗ trợ khách hàng</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  const services = [
    {
      icon: "💍",
      title: "Đám Cưới",
      description: "Thiết kế và tổ chức đám cưới mơ ước của bạn với mọi chi tiết hoàn hảo.",
    },
    {
      icon: "🎉",
      title: "Tiệc Công Ty",
      description: "Tổ chức các sự kiện công ty, gala, hội thảo chuyên nghiệp và ấn tượng.",
    },
    {
      icon: "🎂",
      title: "Tiệc Sinh Nhật",
      description: "Tạo nên những bữa tiệc sinh nhật độc đáo và đáng nhớ cho mọi lứa tuổi.",
    },
    {
      icon: "🌸",
      title: "Trang Trí Sự Kiện",
      description: "Dịch vụ trang trí hoa, backdrop, bàn tiệc với phong cách hiện đại.",
    },
    {
      icon: "📸",
      title: "Chụp Ảnh & Quay Phim",
      description: "Ghi lại những khoảnh khắc quý giá với chất lượng chuyên nghiệp.",
    },
    {
      icon: "🎵",
      title: "Âm Thanh & Ánh Sáng",
      description: "Hệ thống âm thanh, ánh sáng hiện đại tạo không khí sôi động.",
    },
  ]

  return (
    <section id="services" className="py-20 bg-[#F5F0EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1B5E5E] mb-4">Dịch Vụ Của Chúng Tôi</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Cung cấp các dịch vụ tổ chức sự kiện toàn diện từ lên ý tưởng đến thực hiện
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-[#1B5E5E] mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

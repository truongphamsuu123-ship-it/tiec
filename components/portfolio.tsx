export default function Portfolio() {
  const projects = [
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000037494.JPG-xAiW79Jipm1h7MD0rlBRWnBDH1xjt5.jpeg",
      title: "Đám Cưới Vũ Quy",
      category: "Đám Cưới",
      description: "Sự kiện đám cưới sang trọng với trang trí hoa tươi và backdrop ấn tượng",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000036777.JPG-zAxr7WU4zKdPg50LmejIlijQZ3q7as.jpeg",
      title: "Tiệc Công Ty ABC",
      category: "Tiệc Công Ty",
      description: "Tiệc gala công ty với bàn tiệc được trang trí tinh tế và chuyên nghiệp",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000036776.JPG-2EpkUrpGeCRqpN7X3Yp27h4RMfRTpt.jpeg",
      title: "Sự Kiện Kỷ Niệm",
      category: "Sự Kiện Đặc Biệt",
      description: "Trang trí bàn tiệc với chi tiết hoa tươi và màu sắc hài hòa",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000036782.JPG-8Nv0UW0e5BFQBhx52RYbmtCPLia8SL.jpeg",
      title: "Backdrop Sự Kiện",
      category: "Trang Trí",
      description: "Backdrop hiện đại với thiết kế độc đáo cho các sự kiện lớn",
    },
  ]

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1B5E5E] mb-4">Portfolio</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Những sự kiện đã tổ chức thành công của Vũ Quy Event
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                <div className="text-white">
                  <p className="text-sm text-[#D4A574] font-semibold mb-2">{project.category}</p>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-200">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

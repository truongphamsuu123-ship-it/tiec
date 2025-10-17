export default function Footer() {
  return (
    <footer className="bg-[#1B5E5E] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Vũ Quy Event</h3>
            <p className="text-gray-300">Tạo nên những khoảnh khắc đáng nhớ với thiết kế sự kiện sang trọng.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-[#D4A574]">Liên Kết Nhanh</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#about" className="hover:text-[#D4A574] transition">
                  Giới thiệu
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4A574] transition">
                  Dịch vụ
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#D4A574] transition">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D4A574] transition">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-[#D4A574]">Dịch Vụ</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-[#D4A574] transition">
                  Đám Cưới
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4A574] transition">
                  Tiệc Công Ty
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4A574] transition">
                  Trang Trí Sự Kiện
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4A574] transition">
                  Chụp Ảnh & Quay Phim
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-[#D4A574]">Liên Hệ</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Email: info@vuquyevent.com</li>
              <li>Điện thoại: +84 (0) 123 456 789</li>
              <li>Địa chỉ: 123 Đường Nguyễn Huệ, Q.1, TP.HCM</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 Vũ Quy Event. Tất cả quyền được bảo lưu.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-[#D4A574] transition">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-[#D4A574] transition">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-[#D4A574] transition">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

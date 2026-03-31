export default function Home() {
  return (
    <>
      {/* Header / Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600 text-3xl">directions_car</span>
              <span className="text-xl font-extrabold tracking-tight">Madiun<span className="text-blue-600">Trans</span></span>
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-semibold">
              <a className="hover:text-blue-600 transition" href="#armada">Armada</a>
              <a className="hover:text-blue-600 transition" href="#mengapa">Keunggulan</a>
              <a className="hover:text-blue-600 transition" href="#area">Area Layanan</a>
              <a className="hover:text-blue-600 transition" href="#faq">FAQ</a>
            </div>
            <a className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200" href="https://wa.me/628123456789">
              Pesan Sekarang
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">Solusi Transportasi Terbaik</span>
              <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
                Layanan <span className="text-blue-600">Sewa Mobil Madiun</span> Profesional &amp; Terpercaya
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                Nikmati perjalanan nyaman dengan berbagai pilihan armada terbaru. Kami menyediakan <span className="font-semibold">Rental Mobil Lepas Kunci</span> maupun dengan driver untuk kebutuhan wisata, dinas, atau acara keluarga.
              </p>
              <div className="flex flex-wrap gap-4">
                <a className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition" href="#armada">Lihat Katalog</a>
                <div className="flex items-center gap-3 px-4">
                  <div className="flex -space-x-2">
                    <img alt="Customer" className="h-10 w-10 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDT4ZnARVnhbvvby-Z5UyaE62ZTzLgU3xxHVeAD6GeZRwzqfgDndSHMYduACKAetkzRjfrqa71Q5SVCC4_LRhPjcFQrBADHRt0fAm5BFqgVaGfbxaJxYEyJ_iVQF3OeSvgjaKaLBk2JTQ-qQV13WS4SlFtef3RbzHe0xhCjVfO5ou9Gt38v2cyyd3IBC_U1QD8y7tWARFDf7JEFSB7YixxgbqmgUb5U2zbQVvBaRWsF-icUkf2yxXZZVJYwIc2RCfwjXqNj0-AzOQ" />
                    <img alt="Customer" className="h-10 w-10 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLd6GJEolQDu0GsxykjDGxWDuHbcUw4_tGs1h9xvJMjytkd5oRG0dW6lR1p3B6yIaJc-Tv6RNgnH5RIz1_YOa62MvEjTG8TzugbtgrA9zU3Su15h0wjdsM9q27qlu2EN15S0FOkDxf34FLrMSECFDtAhukvauFQcav1OeRUnWDzgIBWGQ4eXBS2b7eM7Lh59KBAQV_2yVuWGqzAkuEVtWUGW8uWmeR_CEzSkMR1f__nZ0n_jqMnJM6AUfq1xVMKgF4uVOgrq4Blw" />
                  </div>
                  <span className="text-sm font-medium text-slate-500">Dipesan 500+ Pelanggan</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
              <img alt="Sewa Hiace Madiun - Toyota Hiace Terbaru" className="relative z-10 rounded-3xl shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg1LqE7bQfe1FvAWD_mriDgzU4yEXIA-5SKUxG-WN281UACW-FSJE97Kfbxtr9qh6isX5vUlhftagte_JGzPCHAYz94OC5Wi-JcJBBRGOggs9MFWNEswVEwLh1IjVENvM3b_VkBudxU7IwDuRyJwoWiHjcZaPOxYPrDdfc5TJ3DHX7lWDTUdkTKKQWvCWGwH6k92LYbyw4Kz67N1TwzokTCkbJ0p10mTNfBq7UMztOKk1h87lY8JhnfPc44WxwuR1O7Iz007dYuA" />
            </div>
          </div>
        </div>
      </section>

      {/* Sewa Mobil Madiun Terbaik Section */}
      <section className="py-20 bg-slate-50 overflow-hidden" id="terbaik">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] shadow-xl shadow-blue-900/5 overflow-hidden border border-gray-100">
            <div className="grid lg:grid-cols-2 items-center">
              <div className="p-8 lg:p-16 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-6">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  CV Berkah Cempaka
                </div>
                <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                  <span className="text-blue-600">Sewa Mobil Madiun</span> Terbaik &amp; Exclusive
                </h2>
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                  CV Berkah Cempaka hadir sebagai pilihan <span className="font-bold text-slate-800 underline decoration-blue-500 decoration-2">Terpercaya</span> untuk kebutuhan transportasi premium Anda. Kami menghadirkan <span className="font-semibold text-slate-800">Armada Terbaru</span> yang selalu prima, termasuk unit unggulan kami: <span className="text-blue-600 font-bold italic">Toyota Innova Zenix</span>.
                </p>
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3 text-slate-700">
                    <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white">
                      <span className="material-symbols-outlined text-[14px]">done</span>
                    </span>
                    <span className="font-medium">Unit Innova Zenix Hybrid &amp; Gasoline Terbaru</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-700">
                    <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white">
                      <span className="material-symbols-outlined text-[14px]">done</span>
                    </span>
                    <span className="font-medium">Sistem Reservasi Mudah &amp; Fast Response</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-700">
                    <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white">
                      <span className="material-symbols-outlined text-[14px]">done</span>
                    </span>
                    <span className="font-medium">Layanan Premium untuk VIP &amp; Business Trip</span>
                  </li>
                </ul>
                <a className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-200" href="https://wa.me/628123456789">
                  Pesan Zenix Sekarang
                  <span className="material-symbols-outlined">arrow_forward</span>
                </a>
              </div>
              <div className="relative h-80 lg:h-full min-h-[400px] order-1 lg:order-2 bg-slate-100">
                <img alt="Toyota Innova Zenix - CV Berkah Cempaka" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU_uOfaC_Mmwyd0iGZcFEhknlN4LfGdAUTfbA96Ixu7WeGxvPzrJPX37HurL5s-8gChTNcyQoBIWbG-qImGzT6WF7MsAPvbbFcPkBr172EZsXGDAd9uVsUehma3yUxsvbwMoxZGp-TqMJRr70BBOGXe2VmwT2jDFJ9qJQybmQ-jtH_Cc579NA7rF2UO5lQwxAuiZT0yGpvH4i_jFJJO70R46PqDwwdDTEYJ01MgWOCHG6zzhLiJvou712b-72T8C5RaVOO_R1kCg" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:hidden"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mengapa Memilih Kami Section (SEO Rich) */}
      <section className="py-20 bg-white" id="armada">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Daftar Harga Sewa Mobil Madiun Terbaru</h2>
            <p className="text-slate-600">Tarif transparan untuk berbagai kebutuhan perjalanan Anda. Tersedia pilihan Lepas Kunci maupun dengan Driver Profesional.</p>
          </div>
          <div className="overflow-x-auto rounded-3xl border border-gray-100 shadow-xl shadow-blue-900/5">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-sm uppercase tracking-wider">
                  <th className="p-6 font-bold">Jenis Armada</th>
                  <th className="p-6 font-bold">Dalam Kota Madiun</th>
                  <th className="p-6 font-bold">Luar Kota Madiun</th>
                  <th className="p-6 font-bold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {/* Avanza */}
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-6">
                    <div className="font-bold text-slate-900">Toyota Avanza / Xenia</div>
                    <div className="text-xs text-slate-500">7 Penumpang • AC Double Blower</div>
                  </td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 text-center">
                    <a className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100" href="https://wa.me/628123456789">
                      <span className="material-symbols-outlined text-sm">call</span> Hubungi Kami
                    </a>
                  </td>
                </tr>
                {/* Innova Reborn */}
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-6">
                    <div className="font-bold text-slate-900">Toyota Innova Reborn</div>
                    <div className="text-xs text-slate-500">7 Penumpang • Captain Seat (Opt)</div>
                  </td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 text-center">
                    <a className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100" href="https://wa.me/628123456789">
                      <span className="material-symbols-outlined text-sm">call</span> Hubungi Kami
                    </a>
                  </td>
                </tr>
                {/* Hiace */}
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-6">
                    <div className="font-bold text-slate-900">Toyota Hiace Premio/Commuter</div>
                    <div className="text-xs text-slate-500">14-16 Penumpang • Ekstra Luas</div>
                  </td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 text-center">
                    <a className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100" href="https://wa.me/628123456789">
                      <span className="material-symbols-outlined text-sm">call</span> Hubungi Kami
                    </a>
                  </td>
                </tr>
                {/* Fortuner */}
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-6">
                    <div className="font-bold text-slate-900">Toyota Fortuner GR Sport</div>
                    <div className="text-xs text-slate-500">7 Penumpang • SUV Premium</div>
                  </td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 text-center">
                    <a className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100" href="https://wa.me/628123456789">
                      <span className="material-symbols-outlined text-sm">call</span> Hubungi Kami
                    </a>
                  </td>
                </tr>
                {/* Alphard */}
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-6">
                    <div className="font-bold text-slate-900">Toyota Alphard / Vellfire</div>
                    <div className="text-xs text-slate-500">VIP Luxury • 7 Penumpang</div>
                  </td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 font-bold text-blue-600">Call</td>
                  <td className="p-6 text-center">
                    <a className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100" href="https://wa.me/628123456789">
                      <span className="material-symbols-outlined text-sm">call</span> Hubungi Kami
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 p-6 bg-blue-50 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 border border-blue-100">
            <p className="text-sm text-slate-700">
              <span className="font-bold">Catatan:</span> Harga sewa dapat berubah sewaktu-waktu tergantung musim liburan dan durasi sewa. Silakan hubungi kami untuk mendapatkan penawaran harga terbaik.
            </p>
            <a className="font-bold text-blue-600 hover:underline flex items-center gap-1" href="https://wa.me/628123456789">
              Konsultasi Gratis <span className="material-symbols-outlined">chevron_right</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50" id="mengapa">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Mengapa Memilih Layanan Sewa Mobil Madiun Kami?</h2>
            <p className="text-slate-600">Kami berkomitmen memberikan pengalaman perjalanan yang aman dan menyenangkan dengan standar pelayanan tinggi untuk setiap pelanggan.</p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {/* USP 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                <span className="material-symbols-outlined">person_celebrate</span>
              </div>
              <h3 className="text-lg font-bold mb-3">Pengemudi Profesional</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Driver kami ramah, berpengalaman, dan menguasai rute jalan di wilayah Jawa Timur.</p>
            </div>
            {/* USP 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-6">
                <span className="material-symbols-outlined">support_agent</span>
              </div>
              <h3 className="text-lg font-bold mb-3">Dukungan 24/7</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Layanan customer service siap membantu proses reservasi dan bantuan darurat kapanpun.</p>
            </div>
            {/* USP 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-6">
                <span className="material-symbols-outlined">clean_hands</span>
              </div>
              <h3 className="text-lg font-bold mb-3">Armada Bersih &amp; Terawat</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Setiap kendaraan melalui pengecekan rutin dan dibersihkan sebelum diserahkan ke pelanggan.</p>
            </div>
            {/* USP 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600 mb-6">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <h3 className="text-lg font-bold mb-3">Harga Kompetitif</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Tarif sewa transparan tanpa biaya tersembunyi, sangat terjangkau untuk semua kalangan.</p>
            </div>
            {/* USP 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 mb-6">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <h3 className="text-lg font-bold mb-3">On-Time</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Ketepatan waktu adalah prioritas kami, baik saat penjemputan maupun pengantaran unit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Area Layanan Section (SEO Local Content) */}
      <section className="py-20 bg-white" id="area">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-extrabold mb-6">Cakupan Luas Area Layanan Kami</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Sebagai penyedia jasa <span className="font-semibold text-blue-600">Sewa Mobil Madiun</span> terkemuka, kami melayani berbagai wilayah untuk memastikan mobilitas Anda tidak terhambat. Baik untuk kebutuhan harian di dalam kota maupun perjalanan jarak jauh dengan <span className="font-semibold text-blue-600">Sewa Elf Madiun</span> untuk rombongan besar.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-blue-600 text-sm">check_circle</span>
                  <span>Kecamatan Kartoharjo</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-blue-600 text-sm">check_circle</span>
                  <span>Kecamatan Manguharjo</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-blue-600 text-sm">check_circle</span>
                  <span>Kecamatan Taman</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-blue-600 text-sm">check_circle</span>
                  <span>Kecamatan Jiwan</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-blue-600 text-sm">check_circle</span>
                  <span>Wilayah Balerejo</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-blue-600 text-sm">check_circle</span>
                  <span>Wilayah Caruban</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-blue-600 text-sm">check_circle</span>
                  <span>Dolopo &amp; Dagangan</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-blue-600 text-sm">check_circle</span>
                  <span>Wungu &amp; Mejayan</span>
                </div>
              </div>
              <p className="mt-8 text-sm text-slate-500 italic">
                *Kami juga melayani penjemputan di Stasiun Madiun, Terminal Purboyo, dan hotel-hotel di area Madiun tanpa biaya tambahan (S&amp;K berlaku).
              </p>
            </div>
            <div className="bg-blue-600 rounded-3xl p-8 lg:p-12 text-white">
              <h3 className="text-2xl font-bold mb-4">Butuh Layanan Antar Jemput?</h3>
              <p className="opacity-90 mb-8 leading-relaxed">
                Kami menyediakan layanan antar jemput unit untuk wilayah <span className="font-bold underline">Rental Mobil Lepas Kunci</span> langsung ke depan pintu rumah atau kantor Anda. Cukup kirimkan lokasi via WhatsApp, tim kami akan segera tiba.
              </p>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                <div className="flex items-center gap-4 mb-4">
                  <span className="material-symbols-outlined">location_on</span>
                  <span className="font-semibold text-lg">Lokasi Strategis</span>
                </div>
                <p className="text-sm opacity-80">Kantor pusat kami berada di pusat kota Madiun, memudahkan akses bagi Anda yang ingin datang langsung ke pool kami.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold mb-4">Pertanyaan yang Sering Diajukan (FAQ)</h2>
            <p className="text-slate-600">Punya pertanyaan seputar layanan kami? Temukan jawabannya di sini.</p>
          </div>
          <div className="space-y-4">
            {/* FAQ Item 1 */}
            <details className="faq-accordion group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <h3 className="text-lg font-bold">Bagaimana cara booking sewa mobil?</h3>
                <span className="faq-icon material-symbols-outlined text-blue-600 transition-transform duration-300">expand_more</span>
              </summary>
              <div className="p-6 pt-0 text-slate-600 border-t border-gray-50">
                <p>Proses booking sangat mudah. Anda bisa menghubungi kami melalui WhatsApp atau formulir website. Sertakan tanggal pemakaian, jenis armada yang diinginkan, dan durasi sewa. Setelah konfirmasi ketersediaan, Anda cukup melakukan pembayaran DP untuk mengamankan unit.</p>
              </div>
            </details>
            {/* FAQ Item 2 */}
            <details className="faq-accordion group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <h3 className="text-lg font-bold">Apakah sudah termasuk driver?</h3>
                <span className="faq-icon material-symbols-outlined text-blue-600 transition-transform duration-300">expand_more</span>
              </summary>
              <div className="p-6 pt-0 text-slate-600 border-t border-gray-50">
                <p>Kami menyediakan dua opsi layanan: All-in (Mobil + Driver + BBM) untuk Anda yang ingin duduk santai, atau <span className="font-semibold italic">Rental Mobil Lepas Kunci</span> bagi Anda yang menginginkan privasi dan fleksibilitas berkendara sendiri dengan syarat dan ketentuan yang berlaku.</p>
              </div>
            </details>
            {/* FAQ Item 3 */}
            <details className="faq-accordion group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <h3 className="text-lg font-bold">Apa saja metode pembayarannya?</h3>
                <span className="faq-icon material-symbols-outlined text-blue-600 transition-transform duration-300">expand_more</span>
              </summary>
              <div className="p-6 pt-0 text-slate-600 border-t border-gray-50">
                <p>Kami menerima pembayaran melalui Transfer Bank (BCA, Mandiri, BRI), E-Wallet (Dana, OVO, ShopeePay), maupun tunai saat penyerahan kunci di lokasi penjemputan.</p>
              </div>
            </details>
            {/* FAQ Item 4 */}
            <details className="faq-accordion group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <h3 className="text-lg font-bold">Apakah bisa sewa harian atau jangka panjang?</h3>
                <span className="faq-icon material-symbols-outlined text-blue-600 transition-transform duration-300">expand_more</span>
              </summary>
              <div className="p-6 pt-0 text-slate-600 border-t border-gray-50">
                <p>Tentu bisa. Kami melayani sewa harian (minimal 12 jam), mingguan, hingga bulanan untuk perusahaan atau kontrak dinas. Semakin lama durasi sewa, semakin kompetitif harga yang kami berikan.</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-blue-400 text-3xl">directions_car</span>
                <span className="text-2xl font-extrabold">Madiun<span className="text-blue-400">Trans</span></span>
              </div>
              <p className="text-slate-400 max-w-md leading-relaxed">
                Penyedia jasa <span className="text-white">Sewa Mobil Madiun</span> terbaik dengan armada lengkap seperti Avanza, Innova Reborn, Fortuner, hingga <span className="text-white">Sewa Elf Madiun</span>. Melayani sepenuh hati untuk perjalanan Anda.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Navigasi</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a className="hover:text-blue-400 transition" href="#armada">Katalog Armada</a></li>
                <li><a className="hover:text-blue-400 transition" href="#mengapa">Keunggulan Kami</a></li>
                <li><a className="hover:text-blue-400 transition" href="#area">Cakupan Wilayah</a></li>
                <li><a className="hover:text-blue-400 transition" href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Kontak</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-blue-400">mail</span>
                  <span>info@madiuntrans.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-blue-400">call</span>
                  <span>+62 812 3456 789</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-sm">© 2024 MadiunTrans. All rights reserved. | Spesialis Sewa Mobil Madiun &amp; Rental Mobil Lepas Kunci.</p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition" href="#"><span className="material-symbols-outlined text-sm">facebook</span></a>
              <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition" href="#"><span className="material-symbols-outlined text-sm">share</span></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

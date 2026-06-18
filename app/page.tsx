import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-white text-[#091268]">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <Image
          src="/logo330.png"
          alt="330.ID"
          width={80}
          height={80}
        />

        <div className="hidden md:flex gap-8 font-medium">
          <a href="#produk">Produk</a>
          <a href="#tentang">Tentang</a>
          <a href="#kontak">Kontak</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-8 py-24 text-center">
        <h1 className="text-6xl md:text-8xl font-black">
          Wear The Message.
        </h1>

        <p className="text-xl mt-8 max-w-3xl mx-auto">
          Jadilah berkat melalui perkataan, perbuatan, dan pakaianmu.
        </p>

        <a
          href="#produk"
          className="inline-block mt-10 bg-[#091268] text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition"
        >
          Shop Collection
        </a>
      </section>

      {/* PRODUK */}
      <section
        id="produk"
        className="max-w-7xl mx-auto px-8 py-20"
      >
        <h2 className="text-4xl font-bold text-center mb-16">
          More Of You Less Of Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* BLUE */}
          <div className="border rounded-3xl p-6 transition duration-300 hover:shadow-2xl hover:-translate-y-2">
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/products/MOYLOM-BLUE-FRONT.png"
                alt="Blue Front"
                width={800}
                height={800}
              />

              <Image
                src="/products/MOYLOM-BLUE-BACK.png"
                alt="Blue Back"
                width={800}
                height={800}
              />
            </div>

            <h3 className="text-2xl font-bold mt-6">
              Royal Blue
            </h3>

            <p className="mt-2">
              More Of You Less Of Me Tee
            </p>

            <p className="text-3xl font-bold mt-4">
              Rp149.000
            </p>

            <p className="text-gray-500 mt-2">
              Made By Order • Oversize Fit
            </p>

            <a
              href="https://wa.me/6281328255985?text=Halo%20saya%20ingin%20memesan%20kaos%20More%20Of%20You%20Less%20Of%20Me%20warna%20Royal%20Blue"
              target="_blank"
              className="inline-block mt-6 bg-[#091268] text-white px-6 py-3 rounded-full font-semibold"
            >
              Pesan Sekarang
            </a>
          </div>

          {/* WHITE */}
          <div className="border rounded-3xl p-6 transition duration-300 hover:shadow-2xl hover:-translate-y-2">
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/products/MOYLOM-WHITE-FRONT.png"
                alt="White Front"
                width={800}
                height={800}
              />

              <Image
                src="/products/MOYLOM-WHITE-BACK.png"
                alt="White Back"
                width={800}
                height={800}
              />
            </div>

            <h3 className="text-2xl font-bold mt-6">
              White
            </h3>

            <p className="mt-2">
              More Of You Less Of Me Tee
            </p>

            <p className="text-3xl font-bold mt-4">
              Rp149.000
            </p>

            <p className="text-gray-500 mt-2">
              Made By Order • Oversize Fit
            </p>

            <a
              href="https://wa.me/6281328255985?text=Halo%20saya%20ingin%20memesan%20kaos%20More%20Of%20You%20Less%20Of%20Me%20warna%20White"
              target="_blank"
              className="inline-block mt-6 bg-[#091268] text-white px-6 py-3 rounded-full font-semibold"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section
        id="tentang"
        className="bg-[#091268] text-white py-24 px-8"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center">
            Tentang 330.ID
          </h2>

          <p className="leading-8 text-lg">
            330.ID adalah brand kaos rohani Kristen yang memiliki visi agar
            setiap orang dapat menyebarkan Injil dan kebenaran Firman Tuhan
            melalui pakaian yang mereka kenakan.
          </p>

          <p className="leading-8 text-lg mt-6">
            Kami percaya bahwa seseorang tidak harus berkhotbah di mimbar
            untuk menjadi berkat. Sebuah pesan yang dikenakan setiap hari
            juga dapat menyampaikan harapan, kekuatan, dan kasih Tuhan
            kepada orang-orang di sekitar.
          </p>

          <p className="leading-8 text-lg mt-6">
            Setiap desain 330.ID dirancang dengan tujuan yang jelas:
            bukan sekadar menampilkan identitas Kristen, tetapi
            menyampaikan pesan yang menguatkan, membangun iman,
            dan menjadi rhema bagi siapa pun yang membaca atau melihatnya.
          </p>

          <p className="leading-8 text-lg mt-6">
            Kami juga berkomitmen untuk tidak menjadikan brand ini sebagai
            sarana mencari keuntungan pribadi. Setiap pembelian menjadi
            bagian dari misi untuk menyebarkan Firman Tuhan melalui
            kreativitas dan desain yang relevan bagi generasi saat ini.
          </p>
        </div>
      </section>

      {/* KONTAK */}
      <section
        id="kontak"
        className="py-24 text-center px-8"
      >
        <h2 className="text-4xl font-bold">
          Pesan Sekarang
        </h2>

        <p className="mt-8 text-lg">
          Transfer Bank BCA
        </p>

        <p className="font-semibold text-xl mt-2">
          3940801787
        </p>

        <p className="mt-2">
          Fernando Richard Prasetyo
        </p>

        <p className="mt-6 text-gray-600">
          QRIS tersedia melalui WhatsApp
        </p>

        <a
          href="https://wa.me/6281328255985"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 bg-[#091268] text-white px-8 py-4 rounded-full font-bold"
        >
          WhatsApp Order
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#091268] text-white py-10 text-center">
        <p className="font-bold text-lg">
          330.ID
        </p>

        <p className="mt-2 text-sm opacity-80">
          Wear The Message.
        </p>

        <p className="mt-4 text-sm opacity-70">
          © 2026 330.ID. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
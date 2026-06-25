import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import semmieLogoSrc from "@/imports/LOGO_SEMMIE_FIX.png";
import {
  Home, BarChart2, BookOpen, User, ShoppingCart,
  Star, Plus, Minus, Search, ChevronRight, ArrowRight,
  ChevronLeft, X, Eye, EyeOff, MapPin, Check, Phone,
  MessageCircle, Navigation, Clock, Bike, CreditCard,
  CheckCircle2, Circle, Truck, Package, ThumbsUp,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ── Color tokens ─────────────────────────────────────────────────────────────
const C = {
  green: "#6E9F5E",
  darkGreen: "#3D6B3A",
  lightGreen: "#DDE8CF",
  pink: "#D9798C",
  cream: "#FFFFFF",
  dark: "#3A2E2A",
  muted: "#7A6E6A",
  white: "#F5F5F5",
  pinkLight: "#F9E6EA",
  border: "#E8E8E8",
};

// ── Products ─────────────────────────────────────────────────────────────────
const products = [
  { id: 1, name: "Semmie Original",   price: 15000, rating: 4.8, reviews: 234, tag: "Best Seller", desc: "SEMMIE berbahan kulit semangka pilihan dengan kuah kaldu gurih — inovasi upcycled food lokal.", waste: "10–14,3 gram", emoji: "🍜", bg: "#DDE8CF" },
  { id: 2, name: "Semmie Chili Oil",  price: 15000, rating: 4.9, reviews: 312, tag: "Populer",     desc: "SEMMIE dengan sensasi chili oil — mie berbahan kulit semangka yang diolah dari bahan yang selama ini terbuang.", waste: "10–14,3 gram", emoji: "🌶️", bg: "#F9E6EA" },
];

const articles = [
  { id: 1, category: "Food Waste",      title: "Kulit Semangka: Limbah yang Berharga",        summary: "Setiap tahun jutaan ton kulit semangka terbuang. Pelajari cara mengubahnya menjadi makanan bergizi.", time: "5 min", emoji: "🍉" },
  { id: 2, category: "Upcycled Food",   title: "Apa Itu Upcycled Food?",                      summary: "Tren inovasi pangan berkelanjutan yang mengubah bahan sisa menjadi produk bernilai tinggi.",         time: "4 min", emoji: "♻️" },
  { id: 3, category: "Sustainability",  title: "SDG 12: Konsumsi & Produksi Bertanggung Jawab", summary: "Bagaimana pilihan makananmu berkontribusi pada tujuan pembangunan berkelanjutan global.",           time: "6 min", emoji: "🌱" },
  { id: 4, category: "Healthy Lifestyle", title: "Kenapa Kulit Semangka Layak Diolah?",         summary: "Kulit semangka selama ini dianggap limbah, padahal memiliki potensi besar sebagai bahan pangan inovatif yang bernilai.", time: "3 min", emoji: "💚" },
];

const learnCategories = ["All", "Food Waste", "Upcycled Food", "Sustainability", "Healthy Lifestyle"];

const badges = [
  { name: "Eco Beginner",      icon: "🌱", unlocked: true,  desc: "Pembelian pertama!" },
  { name: "Waste Warrior",     icon: "⚔️", unlocked: true,  desc: "5 kg waste diselamatkan" },
  { name: "Green Hero",        icon: "🦸", unlocked: true,  desc: "10 kg waste diselamatkan" },
  { name: "Earth Guardian",    icon: "🌍", unlocked: false, desc: "20 kg waste diselamatkan" },
  { name: "Sustainability Star",icon: "⭐", unlocked: false, desc: "50 pembelian" },
];

type Product = typeof products[0];
type CartItem = { product: Product; qty: number };

// ── Shared UI helpers ────────────────────────────────────────────────────────
function SemmieLogo({ size = 48, withText = false }: { size?: number; withText?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <ImageWithFallback src={semmieLogoSrc} alt="Semmie logo" style={{ width: size, height: size, objectFit: "contain" }} />
      {withText && (
        <span className="font-bold tracking-wide" style={{ fontSize: size * 0.45, color: C.darkGreen }}>
          SEMMIE
        </span>
      )}
    </div>
  );
}

function BackHeader({ title, onBack, right }: { title: string; onBack: () => void; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-5 pt-12 pb-4 flex-shrink-0" style={{ background: C.cream }}>
      <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: C.white }}>
        <ChevronLeft size={20} color={C.dark} />
      </button>
      <h2 className="font-bold text-base" style={{ color: C.dark }}>{title}</h2>
      <div className="w-9">{right}</div>
    </div>
  );
}

function GreenBtn({ label, onClick, disabled }: { label: string; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full py-4 rounded-2xl font-bold text-white text-base transition-opacity"
      style={{ background: disabled ? C.muted : C.green, opacity: disabled ? 0.6 : 1 }}
    >
      {label}
    </button>
  );
}

// ── Splash ───────────────────────────────────────────────────────────────────
function SplashScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 2400); return () => clearTimeout(t); }, [onDone]);
  return (
    <div className="flex flex-col items-center justify-center h-full relative overflow-hidden" style={{ background: C.cream }}>
      <div className="absolute top-[-60px] right-[-60px] rounded-full opacity-25" style={{ width: 220, height: 220, background: C.lightGreen }} />
      <div className="absolute bottom-[-40px] left-[-50px] rounded-full opacity-20" style={{ width: 160, height: 160, background: C.pink }} />
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} className="flex flex-col items-center gap-4">
        <SemmieLogo size={100} />
        <div className="text-center">
          <h1 className="font-bold text-3xl" style={{ color: C.darkGreen }}>SEMMIE</h1>
          <p className="text-sm mt-1" style={{ color: C.muted }}>Inovasi Pangan, Bumi Selamat</p>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-16 flex gap-2">
        {[0,1,2].map(i => (
          <motion.div key={i} className="rounded-full" style={{ width: 8, height: 8, background: C.green }}
            animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }} />
        ))}
      </motion.div>
    </div>
  );
}

// ── Onboarding ───────────────────────────────────────────────────────────────
const onboardingSlides = [
  { emoji: "♻️", title: "Kurangi Food Waste Bersama Kami",    desc: "Kulit semangka yang sering terbuang diolah menjadi makanan bernilai tinggi.", bg: C.lightGreen, accent: C.green },
  { emoji: "🍜", title: "Inovasi Upcycled Food",               desc: "Nikmati SEMMIE — mie berbahan kulit semangka, mengubah limbah menjadi produk pangan bernilai.",   bg: C.pinkLight,  accent: C.pink },
  { emoji: "🌍", title: "Setiap Pembelian Memberikan Dampak",  desc: "Pantau kontribusimu dalam mengurangi food waste dan mendukung SDGs.",          bg: C.lightGreen, accent: C.darkGreen },
];

function Onboarding({ onDone }: { onDone: () => void }) {
  const [idx, setIdx] = useState(0);
  const slide = onboardingSlides[idx];
  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <div className="flex-1 flex flex-col items-center justify-center px-8 gap-6">
        <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="flex flex-col items-center gap-6">
          <div className="w-52 h-52 rounded-3xl flex items-center justify-center text-7xl shadow-sm" style={{ background: slide.bg }}>{slide.emoji}</div>
          <div className="text-center flex flex-col gap-2">
            <h2 className="font-bold text-2xl leading-snug" style={{ color: C.dark }}>{slide.title}</h2>
            <p className="text-base leading-relaxed" style={{ color: C.muted }}>{slide.desc}</p>
          </div>
        </motion.div>
      </div>
      <div className="flex justify-center gap-2 pb-4">
        {onboardingSlides.map((_, i) => (
          <div key={i} className="rounded-full transition-all duration-300" style={{ width: i === idx ? 24 : 8, height: 8, background: i === idx ? slide.accent : C.lightGreen }} />
        ))}
      </div>
      <div className="px-6 pb-10">
        {idx < onboardingSlides.length - 1 ? (
          <div className="flex justify-between items-center">
            <button onClick={onDone} style={{ color: C.muted }} className="text-sm font-medium">Lewati</button>
            <button onClick={() => setIdx(idx + 1)} className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-white" style={{ background: slide.accent }}>
              Lanjut <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <GreenBtn label="Mulai Sekarang" onClick={onDone} />
        )}
      </div>
    </div>
  );
}

// ── Auth ─────────────────────────────────────────────────────────────────────
function AuthScreen({ onDone }: { onDone: () => void }) {
  const [showPass, setShowPass] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="flex flex-col h-full px-6 py-8 overflow-y-auto" style={{ background: C.cream }}>
      <div className="flex justify-center mb-8 mt-4"><SemmieLogo size={64} withText /></div>
      <h2 className="font-bold text-2xl mb-1" style={{ color: C.dark }}>{isLogin ? "Selamat Datang!" : "Buat Akun Baru"}</h2>
      <p className="text-sm mb-8" style={{ color: C.muted }}>{isLogin ? "Masuk ke akunmu dan mulai berdampak." : "Bergabung dan jadilah bagian perubahan."}</p>
      <div className="flex flex-col gap-4">
        {!isLogin && (
          <div>
            <label className="text-sm font-medium mb-1 block" style={{ color: C.dark }}>Nama Lengkap</label>
            <input className="w-full px-4 py-3 rounded-xl border text-sm outline-none" style={{ borderColor: C.lightGreen, background: C.white }} placeholder="Nama kamu" />
          </div>
        )}
        <div>
          <label className="text-sm font-medium mb-1 block" style={{ color: C.dark }}>Email</label>
          <input className="w-full px-4 py-3 rounded-xl border text-sm outline-none" style={{ borderColor: C.lightGreen, background: C.white }} placeholder="email@kamu.com" type="email" />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block" style={{ color: C.dark }}>Password</label>
          <div className="relative">
            <input type={showPass ? "text" : "password"} className="w-full px-4 py-3 rounded-xl border text-sm outline-none pr-12" style={{ borderColor: C.lightGreen, background: C.white }} placeholder="••••••••" />
            <button className="absolute right-3 top-1/2 -translate-y-1/2" onClick={() => setShowPass(!showPass)}>
              {showPass ? <EyeOff size={18} color={C.muted} /> : <Eye size={18} color={C.muted} />}
            </button>
          </div>
        </div>
        <div className="mt-2"><GreenBtn label={isLogin ? "Masuk" : "Daftar Sekarang"} onClick={onDone} /></div>
        <div className="flex items-center gap-3 my-1">
          <div className="flex-1 h-px" style={{ background: C.lightGreen }} />
          <span className="text-xs" style={{ color: C.muted }}>atau</span>
          <div className="flex-1 h-px" style={{ background: C.lightGreen }} />
        </div>
        <button className="w-full py-3 rounded-2xl border font-medium text-sm flex items-center justify-center gap-2" style={{ borderColor: C.lightGreen, color: C.dark, background: C.white }}>
          <span className="text-lg font-bold">G</span> Continue with Google
        </button>
        <p className="text-center text-sm mt-2" style={{ color: C.muted }}>
          {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
          <button onClick={() => setIsLogin(!isLogin)} className="font-semibold" style={{ color: C.green }}>{isLogin ? "Daftar" : "Masuk"}</button>
        </p>
      </div>
    </div>
  );
}

// ── SCREEN 1: Product Detail ─────────────────────────────────────────────────
function ProductDetailScreen({ product, onBack, onAddToCart }: { product: Product; onBack: () => void; onAddToCart: (p: Product, qty: number) => void }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      {/* Hero */}
      <div className="relative flex-shrink-0" style={{ height: 280, background: product.bg }}>
        <button onClick={onBack} className="absolute top-12 left-4 w-10 h-10 rounded-full flex items-center justify-center z-10" style={{ background: "rgba(255,255,255,0.9)" }}>
          <ChevronLeft size={20} color={C.dark} />
        </button>
        <div className="absolute inset-0 flex items-center justify-center">
          <span style={{ fontSize: 120 }}>{product.emoji}</span>
        </div>
        <div className="absolute bottom-4 right-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: C.green }}>{product.tag}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        {/* Name + rating + price */}
        <div className="flex justify-between items-start mb-1">
          <h2 className="font-bold text-2xl flex-1 mr-3" style={{ color: C.dark }}>{product.name}</h2>
          <span className="font-bold text-xl flex-shrink-0" style={{ color: C.green }}>Rp {product.price.toLocaleString("id-ID")}</span>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} size={13} fill={s <= Math.round(product.rating) ? C.pink : "none"} color={C.pink} />)}</div>
          <span className="text-sm font-semibold" style={{ color: C.dark }}>{product.rating}</span>
          <span className="text-xs" style={{ color: C.muted }}>({product.reviews} ulasan)</span>
        </div>
        <p className="text-sm leading-relaxed mb-5" style={{ color: C.muted }}>{product.desc}</p>

        {/* Upcycled Info */}
        <div className="rounded-2xl p-4 mb-4" style={{ background: C.white, border: `1px solid ${C.border}` }}>
          <h4 className="font-bold text-sm mb-3" style={{ color: C.dark }}>Tentang Produk</h4>
          <div className="flex flex-col gap-2">
            {[
              { label: "Bahan Utama", val: "Kulit Semangka (Upcycled)" },
              { label: "Kategori",    val: "Upcycled Food" },
              { label: "Asal Bahan", val: "Lokal — Malang, Jawa Timur" },
              { label: "Kemasan",    val: "Ramah Lingkungan" },
            ].map(n => (
              <div key={n.label} className="flex justify-between text-xs">
                <span style={{ color: C.muted }}>{n.label}</span>
                <span className="font-semibold" style={{ color: C.dark }}>{n.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Environmental Impact */}
        <div className="rounded-2xl p-4 mb-5 flex items-start gap-3" style={{ background: C.pinkLight, border: `1px solid #ECC9D2` }}>
          <span className="text-2xl flex-shrink-0">🍉</span>
          <div>
            <h4 className="font-bold text-sm mb-1" style={{ color: C.dark }}>Environmental Impact</h4>
            <p className="text-xs leading-relaxed" style={{ color: C.muted }}>
              Setiap porsi SEMMIE memanfaatkan{" "}
              <span className="font-bold" style={{ color: C.pink }}>sekitar 10–14,3 gram kulit semangka</span> yang sebelumnya menjadi limbah — mendukung circular economy dan pengurangan food waste.
            </p>
          </div>
        </div>

        {/* Qty selector */}
        <div className="flex items-center justify-between mb-6">
          <span className="font-semibold text-sm" style={{ color: C.dark }}>Jumlah</span>
          <div className="flex items-center gap-4">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.lightGreen }}>
              <Minus size={16} color={C.darkGreen} />
            </button>
            <span className="font-bold text-lg w-6 text-center" style={{ color: C.dark }}>{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.green }}>
              <Plus size={16} color={C.white} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pb-6 pt-2 flex-shrink-0">
        <button onClick={() => { onAddToCart(product, qty); onBack(); }}
          className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2"
          style={{ background: C.green }}>
          <ShoppingCart size={18} /> Tambah ke Keranjang — Rp {(product.price * qty).toLocaleString("id-ID")}
        </button>
      </div>
    </div>
  );
}

// ── SCREEN 2: Cart ───────────────────────────────────────────────────────────
function CartScreen({ cart, onBack, onUpdateQty, onCheckout }: { cart: CartItem[]; onBack: () => void; onUpdateQty: (id: number, d: number) => void; onCheckout: () => void }) {
  const [note, setNote] = useState("");
  const [voucher, setVoucher] = useState("");
  const subtotal = cart.reduce((s, c) => s + c.product.price * c.qty, 0);
  const delivery = 8000;
  const total = subtotal + delivery;

  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Keranjang" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <span className="text-5xl">🛒</span>
            <p className="font-medium" style={{ color: C.muted }}>Keranjangmu masih kosong</p>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="rounded-2xl overflow-hidden mb-4" style={{ background: C.white }}>
              {cart.map(({ product: p, qty }, idx) => (
                <div key={p.id}>
                  <div className="flex items-center gap-3 p-4">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: p.bg }}>{p.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm" style={{ color: C.dark }}>{p.name}</p>
                      <p className="text-sm font-bold mt-0.5" style={{ color: C.green }}>Rp {p.price.toLocaleString("id-ID")}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => onUpdateQty(p.id, -1)} className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: C.lightGreen }}>
                        <Minus size={12} color={C.darkGreen} />
                      </button>
                      <span className="w-5 text-center text-sm font-bold" style={{ color: C.dark }}>{qty}</span>
                      <button onClick={() => onUpdateQty(p.id, 1)} className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: C.green }}>
                        <Plus size={12} color={C.white} />
                      </button>
                    </div>
                  </div>
                  {idx < cart.length - 1 && <div className="mx-4 h-px" style={{ background: C.border }} />}
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="rounded-2xl p-4 mb-4" style={{ background: C.white }}>
              <label className="text-sm font-semibold block mb-2" style={{ color: C.dark }}>Catatan Pesanan</label>
              <textarea value={note} onChange={e => setNote(e.target.value)} rows={3}
                className="w-full text-sm outline-none resize-none rounded-xl p-3"
                style={{ background: C.cream, color: C.dark }}
                placeholder="Tambah catatan untuk restoran..." />
            </div>

            {/* Voucher */}
            <div className="rounded-2xl p-4 mb-4 flex gap-2" style={{ background: C.white }}>
              <input value={voucher} onChange={e => setVoucher(e.target.value)}
                className="flex-1 text-sm outline-none px-3 py-2 rounded-xl"
                style={{ background: C.cream, color: C.dark }}
                placeholder="Kode voucher..." />
              <button className="px-4 py-2 rounded-xl font-semibold text-sm text-white" style={{ background: C.green }}>Pakai</button>
            </div>

            {/* Order summary */}
            <div className="rounded-2xl p-4 mb-4" style={{ background: C.white }}>
              <h4 className="font-bold text-sm mb-3" style={{ color: C.dark }}>Ringkasan Pembayaran</h4>
              {[
                { label: "Subtotal", val: `Rp ${subtotal.toLocaleString("id-ID")}` },
                { label: "Ongkos Kirim", val: `Rp ${delivery.toLocaleString("id-ID")}` },
              ].map(r => (
                <div key={r.label} className="flex justify-between text-sm mb-2">
                  <span style={{ color: C.muted }}>{r.label}</span>
                  <span style={{ color: C.dark }}>{r.val}</span>
                </div>
              ))}
              <div className="h-px my-2" style={{ background: C.border }} />
              <div className="flex justify-between font-bold">
                <span style={{ color: C.dark }}>Total Pembayaran</span>
                <span style={{ color: C.green }}>Rp {total.toLocaleString("id-ID")}</span>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="px-5 pb-6 pt-2 flex-shrink-0">
        <GreenBtn label="Lanjut ke Checkout" onClick={onCheckout} disabled={cart.length === 0} />
      </div>
    </div>
  );
}

// ── SCREEN 3: Delivery Address ───────────────────────────────────────────────
function DeliveryAddressScreen({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [selected, setSelected] = useState(0);
  const addresses = [
    { name: "Tiara Dewi", phone: "0812-3456-7890", address: "Jl. Veteran No. 12, Malang, Jawa Timur 65145", label: "Rumah" },
    { name: "Tiara Dewi", phone: "0812-3456-7890", address: "Jl. Soekarno Hatta No. 9, Kav. B, Malang 65141",  label: "Kantor" },
  ];
  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Alamat Pengiriman" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        {/* Map preview */}
        <div className="rounded-2xl overflow-hidden mb-4 relative" style={{ height: 140, background: "#C8DFC8" }}>
          <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.green }}>
              <MapPin size={20} color={C.white} />
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ background: C.white, color: C.dark }}>Malang, Jawa Timur</span>
          </div>
          {/* fake map grid lines */}
          {[20,40,60,80].map(p => (
            <div key={p} className="absolute w-full h-px opacity-20" style={{ top: `${p}%`, background: "#3D6B3A" }} />
          ))}
          {[20,40,60,80].map(p => (
            <div key={p} className="absolute h-full w-px opacity-20" style={{ left: `${p}%`, background: "#3D6B3A" }} />
          ))}
        </div>

        {/* Saved addresses */}
        <h4 className="font-bold text-sm mb-3" style={{ color: C.dark }}>Alamat Tersimpan</h4>
        <div className="flex flex-col gap-3 mb-4">
          {addresses.map((a, i) => (
            <button key={i} onClick={() => setSelected(i)}
              className="rounded-2xl p-4 text-left transition-all"
              style={{ background: C.white, border: `2px solid ${selected === i ? C.green : C.border}` }}>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: selected === i ? C.green : C.border }}>
                  {selected === i && <Check size={11} color={C.white} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-bold text-sm" style={{ color: C.dark }}>{a.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: C.lightGreen, color: C.darkGreen }}>{a.label}</span>
                  </div>
                  <p className="text-xs mb-1" style={{ color: C.muted }}>{a.phone}</p>
                  <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{a.address}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <button className="w-full py-3 rounded-2xl border-2 border-dashed font-semibold text-sm flex items-center justify-center gap-2 mb-4"
          style={{ borderColor: C.green, color: C.green }}>
          <Plus size={16} /> Tambah Alamat Baru
        </button>
      </div>
      <div className="px-5 pb-6 pt-2 flex-shrink-0">
        <GreenBtn label="Lanjutkan" onClick={onNext} />
      </div>
    </div>
  );
}

// ── SCREEN 4: Delivery Method ────────────────────────────────────────────────
function DeliveryMethodScreen({ onBack, onNext }: { onBack: () => void; onNext: (deliveryFee: number, isPickup: boolean) => void }) {
  const [selected, setSelected] = useState<"delivery" | "pickup">("delivery");

  const options = [
    {
      id: "delivery" as const,
      label: "SEMMIE Delivery",
      icon: <Bike size={26} color={C.darkGreen} />,
      desc: "Driver internal SEMMIE — cepat & terpercaya",
      time: "20–30 menit",
      fee: "Rp 8.000",
      feeVal: 8000,
    },
    {
      id: "pickup" as const,
      label: "Pick Up Mandiri",
      icon: <span style={{ fontSize: 26 }}>🏪</span>,
      desc: "Ambil pesanan langsung di outlet SEMMIE",
      time: "Siap dalam 15 menit",
      fee: "Gratis",
      feeVal: 0,
    },
  ];

  const chosen = options.find(o => o.id === selected)!;

  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Metode Pengiriman" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        <div className="flex flex-col gap-3 mb-4">
          {options.map(opt => (
            <button key={opt.id} onClick={() => setSelected(opt.id)} className="rounded-2xl p-5 text-left w-full"
              style={{ background: C.white, border: `2px solid ${selected === opt.id ? C.green : C.border}` }}>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: C.lightGreen }}>
                  {opt.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-base" style={{ color: C.dark }}>{opt.label}</h3>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: selected === opt.id ? C.green : C.border }}>
                      {selected === opt.id && <Check size={11} color="#fff" />}
                    </div>
                  </div>
                  <p className="text-xs mb-3" style={{ color: C.muted }}>{opt.desc}</p>
                  <div className="flex gap-3">
                    <div className="flex items-center gap-1">
                      <Clock size={12} color={C.green} />
                      <span className="text-xs font-medium" style={{ color: C.dark }}>{opt.time}</span>
                    </div>
                    <div className="h-3 w-px" style={{ background: C.border }} />
                    <span className="text-xs font-bold" style={{ color: opt.feeVal === 0 ? C.green : C.green }}>{opt.fee}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {selected === "pickup" && (
          <div className="rounded-2xl p-4 mb-4" style={{ background: C.lightGreen }}>
            <div className="flex gap-3 items-start">
              <span className="text-xl">📍</span>
              <div>
                <p className="font-semibold text-sm mb-0.5" style={{ color: C.darkGreen }}>Lokasi Outlet SEMMIE</p>
                <p className="text-xs leading-relaxed" style={{ color: C.darkGreen }}>Jl. Soekarno Hatta No. 15, Malang<br />Buka: 09.00 – 21.00 WIB</p>
              </div>
            </div>
          </div>
        )}

        {selected === "delivery" && (
          <div className="rounded-2xl p-4" style={{ background: C.lightGreen }}>
            <div className="flex gap-3 items-start">
              <span className="text-xl">🌱</span>
              <div>
                <p className="font-semibold text-sm mb-0.5" style={{ color: C.darkGreen }}>Eco Delivery</p>
                <p className="text-xs leading-relaxed" style={{ color: C.darkGreen }}>Driver SEMMIE menggunakan motor listrik untuk mengurangi emisi karbon.</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="px-5 pb-6 pt-2 flex-shrink-0">
        <GreenBtn label={selected === "pickup" ? "Pilih Pick Up" : "Pilih Pengiriman"} onClick={() => onNext(chosen.feeVal, selected === "pickup")} />
      </div>
    </div>
  );
}

// ── SCREEN 5: Payment Method ─────────────────────────────────────────────────
function PaymentMethodScreen({ cart, deliveryFee, isPickup, onBack, onNext }: { cart: CartItem[]; deliveryFee: number; isPickup: boolean; onBack: () => void; onNext: () => void }) {
  const subtotal = cart.reduce((s, c) => s + c.product.price * c.qty, 0);
  const delivery = deliveryFee;
  const total = subtotal + delivery;
  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Metode Pembayaran" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        {/* QRIS option */}
        <div className="rounded-2xl p-5 mb-4" style={{ background: C.white, border: `2px solid ${C.green}` }}>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: C.cream }}>
              {/* QRIS logo placeholder */}
              <div className="text-center">
                <div className="font-black text-sm" style={{ color: C.darkGreen }}>QRIS</div>
                <div className="font-bold text-[8px]" style={{ color: C.green }}>SCAN TO PAY</div>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base" style={{ color: C.dark }}>QRIS</h3>
                <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: C.green }}>
                  <Check size={11} color={C.white} />
                </div>
              </div>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: C.muted }}>Bayar dengan scan QR dari semua aplikasi perbankan & dompet digital</p>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="rounded-2xl p-4" style={{ background: C.white }}>
          <h4 className="font-bold text-sm mb-3" style={{ color: C.dark }}>Ringkasan Pesanan</h4>
          {cart.map(c => (
            <div key={c.product.id} className="flex justify-between text-sm mb-2">
              <span style={{ color: C.muted }}>{c.product.name} ×{c.qty}</span>
              <span style={{ color: C.dark }}>Rp {(c.product.price * c.qty).toLocaleString("id-ID")}</span>
            </div>
          ))}
          <div className="flex justify-between text-sm mb-2">
            <span style={{ color: C.muted }}>{isPickup ? "Pick Up Mandiri" : "Ongkos Kirim"}</span>
            <span style={{ color: delivery === 0 ? C.green : C.dark }}>{delivery === 0 ? "Gratis" : `Rp ${delivery.toLocaleString("id-ID")}`}</span>
          </div>
          <div className="h-px my-2" style={{ background: C.border }} />
          <div className="flex justify-between font-bold">
            <span style={{ color: C.dark }}>Total</span>
            <span style={{ color: C.green }}>Rp {total.toLocaleString("id-ID")}</span>
          </div>
        </div>
      </div>
      <div className="px-5 pb-6 pt-2 flex-shrink-0">
        <GreenBtn label="Bayar Sekarang" onClick={onNext} />
      </div>
    </div>
  );
}

// ── SCREEN 6: QRIS Payment ───────────────────────────────────────────────────
function QrisScreen({ cart, deliveryFee, onBack, onPaid }: { cart: CartItem[]; deliveryFee: number; onBack: () => void; onPaid: () => void }) {
  const total = cart.reduce((s, c) => s + c.product.price * c.qty, 0) + deliveryFee;
  const [secs, setSecs] = useState(299);
  useEffect(() => {
    if (secs <= 0) return;
    const t = setInterval(() => setSecs(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [secs]);
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");

  // QR Code using CSS grid pattern
  const qrCells = Array.from({ length: 21 * 21 }, (_, i) => {
    const r = Math.floor(i / 21), c = i % 21;
    const corner = (r < 7 && c < 7) || (r < 7 && c >= 14) || (r >= 14 && c < 7);
    return corner || Math.random() > 0.55;
  });

  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Scan QRIS" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-4 flex flex-col items-center">
        <div className="w-full rounded-2xl p-5 mb-4 flex flex-col items-center" style={{ background: C.white }}>
          <p className="text-sm font-medium mb-1" style={{ color: C.muted }}>Total Pembayaran</p>
          <p className="font-black text-3xl mb-4" style={{ color: C.darkGreen }}>Rp {total.toLocaleString("id-ID")}</p>

          {/* QR */}
          <div className="p-3 rounded-2xl mb-4" style={{ background: C.white, border: `2px solid ${C.border}` }}>
            <div className="grid gap-0" style={{ display: "grid", gridTemplateColumns: "repeat(21, 1fr)", width: 189, height: 189 }}>
              {qrCells.map((filled, i) => (
                <div key={i} style={{ background: filled ? C.dark : C.white, width: 9, height: 9 }} />
              ))}
            </div>
          </div>

          {/* Timer */}
          <div className="flex items-center gap-2 mb-3">
            <Clock size={14} color={secs < 60 ? C.pink : C.muted} />
            <span className="font-mono font-bold text-base" style={{ color: secs < 60 ? C.pink : C.dark }}>{mm}:{ss}</span>
            <span className="text-xs" style={{ color: C.muted }}>tersisa</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl mb-4" style={{ background: "#FFF3E0" }}>
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#F59E0B" }} />
            <span className="text-xs font-medium" style={{ color: "#92400E" }}>Menunggu Pembayaran...</span>
          </div>

          <p className="text-xs text-center leading-relaxed" style={{ color: C.muted }}>
            Silakan scan QRIS menggunakan aplikasi pembayaran pilihan Anda.
            <br />Kode berlaku selama {mm}:{ss} menit.
          </p>
        </div>

        {/* Bank logos */}
        <div className="flex gap-3 flex-wrap justify-center mb-4">
          {["BCA", "Mandiri", "OVO", "GoPay", "Dana", "ShopeePay"].map(b => (
            <span key={b} className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: C.white, color: C.muted }}>{b}</span>
          ))}
        </div>
      </div>
      <div className="px-5 pb-6 pt-2 flex-shrink-0">
        <GreenBtn label="Saya Sudah Membayar ✓" onClick={onPaid} />
      </div>
    </div>
  );
}

// ── SCREEN 7: Payment Success ────────────────────────────────────────────────
function PaymentSuccessScreen({ onHome, onTrack }: { onHome: () => void; onTrack: () => void }) {
  return (
    <div className="flex flex-col h-full items-center justify-center px-8" style={{ background: C.cream }}>
      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-28 h-28 rounded-full flex items-center justify-center mb-6" style={{ background: C.lightGreen }}>
        <CheckCircle2 size={56} color={C.green} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-center mb-8">
        <h2 className="font-black text-2xl mb-2" style={{ color: C.dark }}>Pembayaran Berhasil!</h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: C.muted }}>Pesanan Anda sedang diproses oleh tim SEMMIE.</p>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: C.white }}>
          <Package size={14} color={C.green} />
          <span className="text-sm font-bold" style={{ color: C.dark }}>Order #SEM20260001</span>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="w-full flex flex-col gap-3">
        <div className="rounded-2xl p-4 flex flex-col gap-2 mb-1" style={{ background: C.white }}>
          {["10–14,3 gram kulit semangka dimanfaatkan", "Mendukung pengurangan food waste", "Mendukung SDG 12"].map(s => (
            <div key={s} className="flex items-center gap-2">
              <Check size={14} color={C.green} />
              <span className="text-xs" style={{ color: C.dark }}>{s}</span>
            </div>
          ))}
        </div>
        <GreenBtn label="Lacak Pesanan 🏍️" onClick={onTrack} />
        <button onClick={onHome} className="w-full py-4 rounded-2xl font-bold text-sm"
          style={{ background: C.white, color: C.green, border: `1.5px solid ${C.green}` }}>
          Kembali ke Home
        </button>
      </motion.div>
    </div>
  );
}

// ── SCREEN 8: Order Tracking ─────────────────────────────────────────────────
function OrderTrackingScreen({ onBack, onDriverAssigned }: { onBack: () => void; onDriverAssigned: () => void }) {
  const [step, setStep] = useState(1);
  const steps = [
    { label: "Pembayaran Diterima", icon: "✅" },
    { label: "Pesanan Diproses",    icon: "📋" },
    { label: "Sedang Dimasak",      icon: "👨‍🍳" },
    { label: "Driver Ditugaskan",   icon: "🏍️" },
    { label: "Dalam Pengiriman",    icon: "🚀" },
    { label: "Pesanan Tiba",        icon: "🎉" },
  ];

  useEffect(() => {
    if (step < 4) {
      const t = setTimeout(() => setStep(s => s + 1), 1800);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(onDriverAssigned, 1200);
      return () => clearTimeout(t);
    }
  }, [step, onDriverAssigned]);

  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Lacak Pesanan" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        {/* ETA */}
        <div className="rounded-2xl p-4 mb-5 flex items-center gap-3" style={{ background: C.darkGreen }}>
          <Clock size={24} color={C.lightGreen} />
          <div>
            <p className="text-xs" style={{ color: C.lightGreen }}>Estimasi tiba</p>
            <p className="font-bold text-lg text-white">20–30 menit</p>
          </div>
        </div>

        {/* Progress tracker */}
        <div className="rounded-2xl p-5" style={{ background: C.white }}>
          <div className="flex flex-col gap-0">
            {steps.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <div key={s.label} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={{ scale: active ? [1, 1.15, 1] : 1 }}
                      transition={{ repeat: active ? Infinity : 0, duration: 1 }}
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                      style={{ background: done ? C.green : active ? C.lightGreen : C.border, color: done ? C.white : C.muted }}>
                      {done ? <Check size={14} color={C.white} /> : <span style={{ fontSize: 14 }}>{s.icon}</span>}
                    </motion.div>
                    {i < steps.length - 1 && (
                      <div className="w-0.5 h-8 mt-1" style={{ background: done ? C.green : C.border, transition: "background 0.3s" }} />
                    )}
                  </div>
                  <div className="pt-1.5 pb-8">
                    <p className="font-semibold text-sm" style={{ color: done ? C.dark : active ? C.dark : C.muted }}>{s.label}</p>
                    {active && <p className="text-xs mt-0.5 animate-pulse" style={{ color: C.green }}>Sedang berlangsung...</p>}
                    {done && i === 0 && <p className="text-xs mt-0.5" style={{ color: C.muted }}>Pembayaran QRIS diterima</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── SCREEN 9: Driver Assigned ────────────────────────────────────────────────
function DriverAssignedScreen({ onBack, onLiveTrack }: { onBack: () => void; onLiveTrack: () => void }) {
  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Driver Ditugaskan" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        {/* Map preview */}
        <div className="rounded-2xl overflow-hidden mb-4 relative" style={{ height: 160, background: "#C8DFC8" }}>
          {[20,40,60,80].map(p => <div key={p} className="absolute w-full h-px opacity-20" style={{ top: `${p}%`, background: "#3D6B3A" }} />)}
          {[20,40,60,80].map(p => <div key={p} className="absolute h-full w-px opacity-20" style={{ left: `${p}%`, background: "#3D6B3A" }} />)}
          {/* Driver marker */}
          <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2">
            <motion.div animate={{ y: [-3, 3, -3] }} transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-9 h-9 rounded-full flex items-center justify-center shadow-lg text-lg"
              style={{ background: C.green }}>🏍️</motion.div>
          </div>
          {/* Customer marker */}
          <div className="absolute top-2/3 right-1/3 -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.pink }}>
              <MapPin size={16} color={C.white} />
            </div>
          </div>
          {/* Route line */}
          <svg className="absolute inset-0 w-full h-full" style={{ overflow: "visible" }}>
            <line x1="33%" y1="33%" x2="67%" y2="67%" stroke={C.darkGreen} strokeWidth="2" strokeDasharray="6 4" opacity="0.6" />
          </svg>
        </div>

        {/* Driver card */}
        <div className="rounded-2xl p-5 mb-4" style={{ background: C.white }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0" style={{ background: C.lightGreen }}>👨</div>
            <div className="flex-1">
              <h3 className="font-bold text-base" style={{ color: C.dark }}>Andi Pratama</h3>
              <div className="flex items-center gap-1 mt-0.5">
                <Star size={12} fill={C.pink} color={C.pink} />
                <span className="text-xs font-semibold" style={{ color: C.dark }}>4.9</span>
                <span className="text-xs" style={{ color: C.muted }}>(1.2k pengiriman)</span>
              </div>
            </div>
            <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2 }}
              className="px-2 py-1 rounded-lg text-xs font-bold" style={{ background: C.lightGreen, color: C.darkGreen }}>
              Online
            </motion.div>
          </div>
          <div className="flex gap-3 text-xs" style={{ color: C.muted }}>
            <div className="flex items-center gap-1"><Bike size={12} /> Honda Beat</div>
            <div className="h-3 w-px" style={{ background: C.border }} />
            <span className="font-semibold" style={{ color: C.dark }}>N 3412 XB</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <button className="flex-1 py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm"
            style={{ background: C.white, color: C.dark, border: `1.5px solid ${C.border}` }}>
            <MessageCircle size={16} color={C.green} /> Chat
          </button>
          <button className="flex-1 py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm text-white"
            style={{ background: C.green }}>
            <Phone size={16} /> Hubungi
          </button>
        </div>
      </div>
      <div className="px-5 pb-6 pt-2 flex-shrink-0">
        <GreenBtn label="Lihat Live Tracking" onClick={onLiveTrack} />
      </div>
    </div>
  );
}

// ── SCREEN 10: Live Tracking ─────────────────────────────────────────────────
function LiveTrackingScreen({ onBack, onDelivered }: { onBack: () => void; onDelivered: () => void }) {
  const [eta, setEta] = useState(10);
  useEffect(() => {
    if (eta <= 0) { onDelivered(); return; }
    const t = setInterval(() => setEta(e => e - 1), 3000);
    return () => clearInterval(t);
  }, [eta, onDelivered]);

  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Pesanan Dalam Perjalanan" onBack={onBack} />
      {/* Full map */}
      <div className="flex-1 relative overflow-hidden" style={{ background: "#C8DFC8" }}>
        {[10,20,30,40,50,60,70,80,90].map(p => <div key={p} className="absolute w-full h-px opacity-15" style={{ top: `${p}%`, background: "#3D6B3A" }} />)}
        {[10,20,30,40,50,60,70,80,90].map(p => <div key={p} className="absolute h-full w-px opacity-15" style={{ left: `${p}%`, background: "#3D6B3A" }} />)}

        {/* Animated driver */}
        <motion.div className="absolute" style={{ top: "25%", left: "30%" }}
          animate={{ x: [0, 60, 80, 100], y: [0, 20, 50, 80] }}
          transition={{ duration: 30, ease: "linear", repeat: 0 }}>
          <div className="relative">
            <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-xl text-xl" style={{ background: C.white }}>🏍️</div>
            <motion.div className="absolute -inset-1 rounded-full" style={{ border: `2px solid ${C.green}` }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }} transition={{ repeat: Infinity, duration: 2 }} />
          </div>
        </motion.div>

        {/* Customer pin */}
        <div className="absolute" style={{ bottom: "20%", right: "20%" }}>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg" style={{ background: C.pink }}>
              <MapPin size={18} color={C.white} />
            </div>
            <div className="w-1 h-4" style={{ background: C.pink }} />
            <div className="w-2 h-0.5 rounded-full" style={{ background: C.pink }} />
          </div>
        </div>

        {/* ETA chip at top */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full shadow-lg" style={{ background: C.white }}>
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: C.green }} />
          <span className="text-sm font-bold" style={{ color: C.dark }}>~{eta} menit lagi</span>
        </div>

        {/* Bottom info card */}
        <div className="absolute bottom-0 inset-x-0 p-4" style={{ background: "linear-gradient(to top, rgba(255,248,240,1) 70%, transparent)" }}>
          <div className="rounded-2xl p-4 mb-3" style={{ background: C.white }}>
            <p className="text-xs font-medium mb-1" style={{ color: C.muted }}>Status Pengiriman</p>
            <p className="font-bold text-sm" style={{ color: C.dark }}>Driver menuju lokasi Anda</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1">
                <Bike size={13} color={C.green} />
                <span className="text-xs font-medium" style={{ color: C.muted }}>Andi Pratama</span>
              </div>
              <div className="h-3 w-px" style={{ background: C.border }} />
              <span className="text-xs" style={{ color: C.muted }}>N 3412 XB</span>
            </div>
          </div>
          <button className="w-full py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm"
            style={{ background: C.white, color: C.dark, border: `1.5px solid ${C.border}` }}>
            <Phone size={16} color={C.green} /> Hubungi Driver
          </button>
        </div>
      </div>
    </div>
  );
}

// ── SCREEN 11: Order Delivered ────────────────────────────────────────────────
function OrderDeliveredScreen({ cart, onRate, onReorder }: { cart: CartItem[]; onRate: () => void; onReorder: () => void }) {
  const firstItem = cart[0];
  return (
    <div className="flex flex-col h-full px-5" style={{ background: C.cream }}>
      <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center gap-6 py-8">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-32 h-32 rounded-full flex items-center justify-center" style={{ background: C.lightGreen }}>
          <span style={{ fontSize: 64 }}>🎉</span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-center">
          <h2 className="font-black text-2xl mb-2" style={{ color: C.dark }}>Pesanan Telah Diterima!</h2>
          <p className="text-sm" style={{ color: C.muted }}>Terima kasih telah memilih SEMMIE.</p>
        </motion.div>

        {firstItem && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
            className="rounded-2xl p-4 w-full flex items-center gap-3" style={{ background: C.white }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: firstItem.product.bg }}>{firstItem.product.emoji}</div>
            <div>
              <p className="font-semibold text-sm" style={{ color: C.dark }}>{firstItem.product.name}</p>
              <p className="text-xs" style={{ color: C.muted }}>{firstItem.qty}x porsi</p>
            </div>
          </motion.div>
        )}

        {/* Impact */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="rounded-2xl p-4 w-full" style={{ background: C.lightGreen }}>
          <p className="font-bold text-sm mb-3" style={{ color: C.darkGreen }}>Your Impact 🌱</p>
          {["10–14,3 gram kulit semangka dimanfaatkan", "Mendukung pengurangan food waste", "Mendukung SDG 12"].map(s => (
            <div key={s} className="flex items-center gap-2 mb-1.5">
              <Check size={13} color={C.green} />
              <span className="text-xs font-medium" style={{ color: C.darkGreen }}>{s}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="pb-6 flex flex-col gap-3 flex-shrink-0">
        <GreenBtn label="Beri Rating ⭐" onClick={onRate} />
        <button onClick={onReorder} className="w-full py-4 rounded-2xl font-bold text-sm"
          style={{ background: C.white, color: C.green, border: `1.5px solid ${C.green}` }}>
          Pesan Lagi
        </button>
      </div>
    </div>
  );
}

// ── SCREEN 12: Rating ────────────────────────────────────────────────────────
function RatingScreen({ onBack, onSubmit }: { onBack: () => void; onSubmit: () => void }) {
  const [foodRating, setFoodRating] = useState(0);
  const [driverRating, setDriverRating] = useState(0);
  const [review, setReview] = useState("");
  const tags = ["Lezat!", "Porsi pas", "Cepat", "Ramah", "Eco-friendly", "Rekomendasi!"];
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  function toggleTag(t: string) { setSelectedTags(s => s.includes(t) ? s.filter(x => x !== t) : [...s, t]); }

  function StarRow({ value, onChange }: { value: number; onChange: (v: number) => void }) {
    return (
      <div className="flex gap-1">
        {[1,2,3,4,5].map(s => (
          <button key={s} onClick={() => onChange(s)}>
            <motion.div whileTap={{ scale: 1.3 }}>
              <Star size={32} fill={s <= value ? C.pink : "none"} color={s <= value ? C.pink : C.border} strokeWidth={1.5} />
            </motion.div>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Bagaimana Pengalaman Anda?" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        {/* Food rating */}
        <div className="rounded-2xl p-5 mb-4" style={{ background: C.white }}>
          <p className="font-bold text-sm mb-1" style={{ color: C.dark }}>Rating Makanan</p>
          <p className="text-xs mb-3" style={{ color: C.muted }}>Bagaimana rasa Semmie Chili Oil?</p>
          <StarRow value={foodRating} onChange={setFoodRating} />
        </div>

        {/* Driver rating */}
        <div className="rounded-2xl p-5 mb-4" style={{ background: C.white }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: C.lightGreen }}>👨</div>
            <div>
              <p className="font-bold text-sm" style={{ color: C.dark }}>Rating Driver</p>
              <p className="text-xs" style={{ color: C.muted }}>Andi Pratama</p>
            </div>
          </div>
          <StarRow value={driverRating} onChange={setDriverRating} />
        </div>

        {/* Quick tags */}
        <div className="mb-4">
          <p className="font-bold text-sm mb-2" style={{ color: C.dark }}>Apa yang paling kamu suka?</p>
          <div className="flex flex-wrap gap-2">
            {tags.map(t => (
              <button key={t} onClick={() => toggleTag(t)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                style={{ background: selectedTags.includes(t) ? C.green : C.white, color: selectedTags.includes(t) ? C.white : C.muted, border: `1.5px solid ${selectedTags.includes(t) ? C.green : C.border}` }}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Review text */}
        <div className="rounded-2xl p-4" style={{ background: C.white }}>
          <label className="text-sm font-bold block mb-2" style={{ color: C.dark }}>Tulis Ulasan</label>
          <textarea value={review} onChange={e => setReview(e.target.value)} rows={4}
            className="w-full text-sm outline-none resize-none rounded-xl p-3"
            style={{ background: C.cream, color: C.dark }}
            placeholder="Ceritakan pengalaman kamu dengan SEMMIE..." />
        </div>
      </div>
      <div className="px-5 pb-6 pt-2 flex-shrink-0">
        <GreenBtn label="Kirim Ulasan" onClick={onSubmit} disabled={foodRating === 0 || driverRating === 0} />
      </div>
    </div>
  );
}

// ── Cart sheet (quick overlay) ────────────────────────────────────────────────
function CartSheet({ cart, onClose, onUpdateQty, onGoToCart }: { cart: CartItem[]; onClose: () => void; onUpdateQty: (id: number, d: number) => void; onGoToCart: () => void }) {
  const total = cart.reduce((s, c) => s + c.product.price * c.qty, 0);
  return (
    <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }}
      className="absolute inset-x-0 bottom-0 rounded-t-3xl z-50 flex flex-col max-h-[70%]" style={{ background: C.white }}>
      <div className="flex justify-between items-center px-5 py-4 border-b" style={{ borderColor: C.lightGreen }}>
        <h3 className="font-bold text-lg" style={{ color: C.dark }}>Keranjang</h3>
        <button onClick={onClose}><X size={20} color={C.muted} /></button>
      </div>
      <div className="flex-1 overflow-y-auto px-5 py-3 flex flex-col gap-3">
        {cart.length === 0 && <p className="text-center py-8" style={{ color: C.muted }}>Keranjangmu masih kosong 🛒</p>}
        {cart.map(({ product: p, qty }) => (
          <div key={p.id} className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: p.bg }}>{p.emoji}</div>
            <div className="flex-1">
              <p className="font-semibold text-sm" style={{ color: C.dark }}>{p.name}</p>
              <p className="text-sm font-bold" style={{ color: C.green }}>Rp {p.price.toLocaleString("id-ID")}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => onUpdateQty(p.id, -1)} className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: C.lightGreen }}><Minus size={12} color={C.darkGreen} /></button>
              <span className="w-5 text-center text-sm font-bold" style={{ color: C.dark }}>{qty}</span>
              <button onClick={() => onUpdateQty(p.id, 1)} className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: C.green }}><Plus size={12} color={C.white} /></button>
            </div>
          </div>
        ))}
      </div>
      {cart.length > 0 && (
        <div className="px-5 py-4 border-t" style={{ borderColor: C.lightGreen }}>
          <div className="flex justify-between mb-3">
            <span className="text-sm" style={{ color: C.muted }}>Total</span>
            <span className="font-bold" style={{ color: C.dark }}>Rp {total.toLocaleString("id-ID")}</span>
          </div>
          <GreenBtn label="Lihat Keranjang" onClick={onGoToCart} />
        </div>
      )}
    </motion.div>
  );
}

// ── Home Screen ───────────────────────────────────────────────────────────────
function HomeScreen({ cart, onAddToCart, onProductSelect, onCartOpen, onViewOrders, hasActiveOrder }: { cart: CartItem[]; onAddToCart: (p: Product, qty: number) => void; onProductSelect: (p: Product) => void; onCartOpen: () => void; onViewOrders: () => void; hasActiveOrder: boolean }) {
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: C.cream }}>
      <div className="flex justify-between items-center px-5 pt-12 pb-3">
        <div>
          <p className="text-sm" style={{ color: C.muted }}>Halo, Tiara 👋</p>
          <h2 className="font-bold text-xl" style={{ color: C.dark }}>Temukan Mie Favoritmu</h2>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative" onClick={onCartOpen}>
            <ShoppingCart size={22} color={C.dark} />
            {cartCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white flex items-center justify-center text-[10px] font-bold" style={{ background: C.pink }}>{cartCount}</span>}
          </button>
          <SemmieLogo size={32} />
        </div>
      </div>

      <div className="mx-5 rounded-3xl overflow-hidden mb-5" style={{ background: C.darkGreen, minHeight: 160 }}>
        <div className="px-5 pt-5 pb-5 flex justify-between items-start">
          <div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full mb-2 inline-block" style={{ background: C.green, color: C.white }}>NEW</span>
            <h3 className="font-bold text-white text-xl leading-snug">Eat Better,<br />Waste Less</h3>
            <p className="text-xs mt-1 leading-relaxed" style={{ color: C.lightGreen }}>Mie berbahan kulit semangka<br />— upcycled food inovasi lokal.</p>
            <button className="mt-3 px-4 py-2 rounded-xl font-semibold text-sm" style={{ background: C.green, color: C.white }}>Pesan Sekarang</button>
          </div>
          <div className="text-6xl mr-2 mb-1">🍉</div>
        </div>
      </div>

      {/* Active order banner */}
      {hasActiveOrder && (
        <motion.button initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          onClick={onViewOrders}
          className="mx-5 mb-4 rounded-2xl p-4 flex items-center gap-3 w-[calc(100%-40px)]"
          style={{ background: C.lightGreen, border: `1.5px solid ${C.green}` }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.green }}>
            <Package size={18} color="#fff" />
          </div>
          <div className="flex-1 text-left">
            <p className="font-bold text-sm" style={{ color: C.darkGreen }}>Pesanan sedang diproses</p>
            <p className="text-xs" style={{ color: C.green }}>Lihat Pesanan Saya →</p>
          </div>
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: C.green }} />
        </motion.button>
      )}

      {/* Lihat Pesanan button (always visible) */}
      <button onClick={onViewOrders}
        className="mx-5 mb-4 rounded-2xl p-3 flex items-center gap-3 w-[calc(100%-40px)]"
        style={{ background: C.white, border: `1.5px solid ${C.border}` }}>
        <Package size={16} color={C.green} />
        <span className="flex-1 text-sm font-semibold text-left" style={{ color: C.dark }}>Lihat Pesanan Saya</span>
        <ChevronRight size={16} color={C.muted} />
      </button>

      <div className="px-5 mb-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-lg" style={{ color: C.dark }}>Produk Populer</h3>
          <button className="text-xs font-semibold flex items-center gap-1" style={{ color: C.green }}>Lihat Semua <ChevronRight size={14} /></button>
        </div>
        <div className="flex flex-col gap-3">
          {products.map(p => (
            <motion.div key={p.id} whileTap={{ scale: 0.98 }} onClick={() => onProductSelect(p)}
              className="rounded-2xl p-4 flex items-center gap-4 cursor-pointer" style={{ background: C.white }}>
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0" style={{ background: p.bg }}>{p.emoji}</div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm" style={{ color: C.dark }}>{p.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star size={11} fill={C.pink} color={C.pink} />
                  <span className="text-xs" style={{ color: C.muted }}>{p.rating}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium ml-1" style={{ background: C.lightGreen, color: C.darkGreen }}>{p.tag}</span>
                </div>
                <p className="font-bold text-sm mt-0.5" style={{ color: C.green }}>Rp {p.price.toLocaleString("id-ID")}</p>
              </div>
              <button className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.green }}
                onClick={e => { e.stopPropagation(); onAddToCart(p, 1); }}>
                <Plus size={16} color={C.white} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="px-5 mb-5">
        <h3 className="font-bold text-lg mb-3" style={{ color: C.dark }}>Dampak Kamu 🌱</h3>
        <div className="rounded-2xl p-4 flex gap-3" style={{ background: C.darkGreen }}>
          {[["0", "Mangkuk Dibeli"], ["0 kg", "Waste Saved"], ["🌱", "Eco Beginner"]].map(([v, l]) => (
            <div key={l} className="flex-1 text-center">
              <p className="font-bold text-xl text-white">{v}</p>
              <p className="text-xs" style={{ color: C.lightGreen }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 mb-8">
        <h3 className="font-bold text-lg mb-3" style={{ color: C.dark }}>Mengapa Semmie?</h3>
        <div className="flex gap-3">
          {[["🍉","Upcycled Food"],["♻️","Reduce Waste"],["🌱","Sustainable"]].map(([icon, label]) => (
            <div key={label} className="flex-1 rounded-2xl p-3 flex flex-col items-center gap-1.5 text-center" style={{ background: C.white }}>
              <span className="text-2xl">{icon}</span>
              <span className="text-[11px] font-semibold" style={{ color: C.dark }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Impact Screen ─────────────────────────────────────────────────────────────
function ImpactScreen() {
  const stats = [
    { label: "Food Waste Saved", value: "1.240 kg", icon: "🗑️", color: C.green },
    { label: "CO₂ Reduced",      value: "315 kg",   icon: "🌿", color: C.darkGreen },
    { label: "Bowls Sold",       value: "4.800+",   icon: "🍜", color: C.pink },
  ];
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: C.cream }}>
      <div className="px-5 pt-16 pb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: C.green }}>Sustainability</p>
          <h2 className="font-bold text-2xl" style={{ color: C.dark }}>Impact Dashboard</h2>
        </div>
        <SemmieLogo size={32} />
      </div>
      <div className="px-5 mb-5 flex flex-col gap-3">
        {stats.map(s => (
          <div key={s.label} className="rounded-2xl p-4 flex items-center gap-4" style={{ background: C.white }}>
            <span className="text-3xl">{s.icon}</span>
            <div className="flex-1">
              <p className="text-xs font-medium" style={{ color: C.muted }}>{s.label}</p>
              <p className="font-bold text-xl" style={{ color: s.color }}>{s.value}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 mb-5">
        <h3 className="font-bold text-base mb-3" style={{ color: C.dark }}>Dampak Personalmu</h3>
        <div className="rounded-2xl p-4" style={{ background: C.darkGreen }}>
          <p className="text-xs mb-3" style={{ color: C.lightGreen }}>You contributed</p>
          <div className="flex gap-4 mb-3">
            {[["0 kg","Waste Saved"],["0","Bowls"],["0","Eco Points"]].map(([v,l]) => (
              <div key={l}>
                <p className="font-bold text-xl text-white">{v}</p>
                <p className="text-xs" style={{ color: C.lightGreen }}>{l}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2"><span className="text-lg">🌱</span><span className="font-bold text-sm text-white">Eco Level: Eco Beginner</span></div>
        </div>
      </div>
      <div className="px-5 mb-8">
        <h3 className="font-bold text-base mb-3" style={{ color: C.dark }}>Pencapaian</h3>
        <div className="flex gap-3 flex-wrap">
          {badges.map(b => (
            <div key={b.name} className="flex flex-col items-center gap-1 p-3 rounded-2xl flex-1 min-w-[70px]"
              style={{ background: b.unlocked ? C.lightGreen : "#F0F0F0", opacity: b.unlocked ? 1 : 0.5 }}>
              <span className="text-2xl">{b.icon}</span>
              <span className="text-[10px] font-semibold text-center" style={{ color: b.unlocked ? C.darkGreen : C.muted }}>{b.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Learn Screen ──────────────────────────────────────────────────────────────
function LearnScreen() {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = articles.filter(a => (cat === "All" || a.category === cat) && a.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: C.cream }}>
      <div className="px-5 pt-16 pb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: C.green }}>Edukasi</p>
          <h2 className="font-bold text-2xl" style={{ color: C.dark }}>Learn Sustainability</h2>
        </div>
        <SemmieLogo size={32} />
      </div>
      <div className="px-5 mb-4">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: C.white }}>
          <Search size={16} color={C.muted} />
          <input value={search} onChange={e => setSearch(e.target.value)} className="flex-1 text-sm outline-none bg-transparent" placeholder="Cari artikel..." style={{ color: C.dark }} />
        </div>
      </div>
      <div className="px-5 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {learnCategories.map(c => (
            <button key={c} onClick={() => setCat(c)} className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold"
              style={{ background: cat === c ? C.green : C.white, color: cat === c ? C.white : C.muted }}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="px-5 flex flex-col gap-3 mb-8">
        {filtered.map(a => (
          <motion.div key={a.id} whileTap={{ scale: 0.98 }} className="rounded-2xl p-4 flex gap-4" style={{ background: C.white }}>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: C.lightGreen }}>{a.emoji}</div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full mb-1 inline-block" style={{ background: C.lightGreen, color: C.darkGreen }}>{a.category}</span>
              <p className="font-semibold text-sm leading-snug" style={{ color: C.dark }}>{a.title}</p>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: C.muted }}>{a.summary}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs" style={{ color: C.muted }}>{a.time} read</span>
                <button className="text-xs font-semibold flex items-center gap-1" style={{ color: C.green }}>Baca <ChevronRight size={12} /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── Order History Screen ──────────────────────────────────────────────────────
type OrderRecord = { id: string; date: string; items: string; total: number; status: "Selesai" | "Diproses" | "Dibatalkan" };

const orderHistory: OrderRecord[] = [
  { id: "#SEM20260001", date: "23 Jun 2026, 14:32", items: "Semmie Chili Oil ×1",   total: 15000, status: "Diproses" },
  { id: "#SEM20260000", date: "20 Jun 2026, 11:15", items: "Semmie Original ×2",    total: 30000, status: "Selesai" },
  { id: "#SEM20259998", date: "15 Jun 2026, 18:44", items: "Semmie Chili Oil ×1",   total: 23000, status: "Selesai" },
  { id: "#SEM20259990", date: "10 Jun 2026, 09:30", items: "Semmie Original ×1",    total: 23000, status: "Selesai" },
];

function statusColor(s: OrderRecord["status"]) {
  if (s === "Selesai") return { bg: C.lightGreen, text: C.darkGreen };
  if (s === "Diproses") return { bg: "#FFF3E0", text: "#E65100" };
  return { bg: "#FCE4EC", text: "#C62828" };
}

function OrderHistoryScreen({ onBack, onTrackOrder }: { onBack: () => void; onTrackOrder: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full" style={{ background: C.cream }}>
      <BackHeader title="Riwayat Pembelian" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        {orderHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-52 gap-3">
            <span className="text-5xl">🛍️</span>
            <p className="text-sm" style={{ color: C.muted }}>Belum ada pesanan</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {orderHistory.map(order => {
              const sc = statusColor(order.status);
              const open = expanded === order.id;
              return (
                <button key={order.id} onClick={() => setExpanded(open ? null : order.id)}
                  className="rounded-2xl p-4 text-left w-full transition-all"
                  style={{ background: C.white, border: `1.5px solid ${open ? C.green : C.border}` }}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="font-bold text-sm" style={{ color: C.dark }}>{order.id}</p>
                      <p className="text-xs mt-0.5" style={{ color: C.muted }}>{order.date}</p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-1 rounded-full flex-shrink-0"
                      style={{ background: sc.bg, color: sc.text }}>{order.status}</span>
                  </div>
                  <p className="text-xs mb-2" style={{ color: C.muted }}>{order.items}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm" style={{ color: C.green }}>Rp {order.total.toLocaleString("id-ID")}</span>
                    <ChevronRight size={14} color={C.muted} style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform 0.2s" }} />
                  </div>

                  {open && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 pt-3 overflow-hidden"
                      style={{ borderTop: `1px solid ${C.border}` }}>
                      <div className="flex flex-col gap-2">
                        {[
                          { label: "Produk", val: order.items },
                          { label: "Tanggal", val: order.date },
                          { label: "Metode Bayar", val: "QRIS" },
                          { label: "Total", val: `Rp ${order.total.toLocaleString("id-ID")}` },
                          { label: "Status", val: order.status },
                        ].map(r => (
                          <div key={r.label} className="flex justify-between text-xs">
                            <span style={{ color: C.muted }}>{r.label}</span>
                            <span className="font-semibold" style={{ color: C.dark }}>{r.val}</span>
                          </div>
                        ))}
                      </div>
                      {order.status === "Diproses" && (
                        <button onClick={e => { e.stopPropagation(); onTrackOrder(); }}
                          className="mt-3 w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
                          style={{ background: C.green, color: "#fff" }}>
                          <Bike size={14} /> Lacak Pesanan
                        </button>
                      )}
                      {order.status === "Selesai" && (
                        <button className="mt-3 w-full py-2 rounded-xl text-xs font-bold"
                          style={{ background: C.lightGreen, color: C.darkGreen }}>
                          Pesan Lagi
                        </button>
                      )}
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Profile Screen ────────────────────────────────────────────────────────────
function ProfileScreen({ onOrderHistory }: { onOrderHistory: () => void }) {
  const menu: [string, string, (() => void)?][] = [
    ["🛍️", "Riwayat Pembelian", onOrderHistory],
    ["🎁", "Reward & Voucher"],
    ["🏆", "Achievement"],
    ["⚙️", "Pengaturan"],
    ["❓", "Bantuan"],
  ];
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: C.cream }}>
      <div className="mx-5 mt-20 mb-5 rounded-3xl p-5" style={{ background: C.darkGreen }}>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0" style={{ background: C.green }}>👩</div>
          <div>
            <h3 className="font-bold text-lg text-white">Tiara Dewi</h3>
            <p className="text-xs" style={{ color: C.lightGreen }}>tiara.dewi@email.com</p>
          </div>
          <div className="ml-auto"><SemmieLogo size={32} /></div>
        </div>
        <div className="flex gap-3">
          {[["0","Eco Points"],["Eco Beginner","Level 🌱"]].map(([v,l]) => (
            <div key={l} className="flex-1 rounded-2xl p-3 text-center" style={{ background: "rgba(255,255,255,0.1)" }}>
              <p className="font-bold text-lg text-white">{v}</p>
              <p className="text-xs" style={{ color: C.lightGreen }}>{l}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="px-5 mb-5">
        <h3 className="font-bold text-base mb-3" style={{ color: C.dark }}>Badge Pencapaian</h3>
        <div className="flex gap-2">
          {badges.filter(b => b.unlocked).map(b => (
            <div key={b.name} className="flex flex-col items-center gap-1 p-3 rounded-2xl" style={{ background: C.lightGreen }}>
              <span className="text-xl">{b.icon}</span>
              <span className="text-[10px] font-semibold" style={{ color: C.darkGreen }}>{b.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="px-5 mb-8">
        <div className="rounded-2xl overflow-hidden" style={{ background: C.white }}>
          {menu.map(([icon, label, handler], i) => (
            <div key={label as string}>
              <button onClick={handler as (() => void) | undefined} className="w-full flex items-center gap-4 px-4 py-4">
                <span className="text-xl">{icon}</span>
                <span className="flex-1 text-sm font-medium text-left" style={{ color: C.dark }}>{label}</span>
                <ChevronRight size={16} color={C.muted} />
              </button>
              {i < menu.length - 1 && <div className="mx-4 h-px" style={{ background: C.lightGreen }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Bottom Nav ────────────────────────────────────────────────────────────────
type TabId = "home" | "impact" | "learn" | "profile";
const tabs: { id: TabId; icon: typeof Home; label: string }[] = [
  { id: "home",    icon: Home,     label: "Home" },
  { id: "impact",  icon: BarChart2, label: "Impact" },
  { id: "learn",   icon: BookOpen,  label: "Learn" },
  { id: "profile", icon: User,      label: "Profile" },
];

function BottomNav({ active, onChange }: { active: TabId; onChange: (t: TabId) => void }) {
  return (
    <div className="flex items-center border-t flex-shrink-0" style={{ background: "#FFFFFF", borderColor: C.lightGreen }}>
      {tabs.map(({ id, icon: Icon, label }) => {
        const isActive = id === active;
        return (
          <button key={id} onClick={() => onChange(id)} className="flex-1 flex flex-col items-center py-3 gap-1">
            <Icon size={20} color={isActive ? C.green : C.muted} strokeWidth={isActive ? 2.5 : 1.8} />
            <span className="text-[10px] font-semibold" style={{ color: isActive ? C.green : C.muted }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ── App root ──────────────────────────────────────────────────────────────────
type AppScreen =
  | "splash" | "onboarding" | "auth"
  | "main" | "orderHistory"
  | "productDetail" | "cart" | "address" | "deliveryMethod"
  | "payment" | "qris" | "paymentSuccess"
  | "orderTracking" | "driverAssigned" | "liveTracking"
  | "delivered" | "rating" | "ratingDone";

export default function App() {
  const [screen, setScreen] = useState<AppScreen>("splash");
  const [tab, setTab] = useState<TabId>("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deliveryFee, setDeliveryFee] = useState(8000);
  const [isPickup, setIsPickup] = useState(false);
  const [hasActiveOrder, setHasActiveOrder] = useState(false);

  function addToCart(p: Product, qty: number) {
    setCart(prev => {
      const ex = prev.find(c => c.product.id === p.id);
      if (ex) return prev.map(c => c.product.id === p.id ? { ...c, qty: c.qty + qty } : c);
      return [...prev, { product: p, qty }];
    });
  }
  function updateQty(id: number, delta: number) {
    setCart(prev => prev.map(c => c.product.id === id ? { ...c, qty: c.qty + delta } : c).filter(c => c.qty > 0));
  }
  function go(s: AppScreen) { setScreen(s); setCartOpen(false); }
  function goHome() { go("main"); setTab("home"); }

  function renderScreen() {
    switch (screen) {
      case "splash":        return <SplashScreen onDone={() => go("onboarding")} />;
      case "onboarding":    return <Onboarding onDone={() => go("auth")} />;
      case "auth":          return <AuthScreen onDone={() => go("main")} />;
      case "productDetail": return selectedProduct ? (
        <ProductDetailScreen product={selectedProduct} onBack={() => go("main")} onAddToCart={addToCart} />
      ) : null;
      case "cart":          return <CartScreen cart={cart} onBack={() => go("main")} onUpdateQty={updateQty} onCheckout={() => go("address")} />;
      case "address":       return <DeliveryAddressScreen onBack={() => go("cart")} onNext={() => go("deliveryMethod")} />;
      case "deliveryMethod":return <DeliveryMethodScreen onBack={() => go("address")} onNext={(fee, pickup) => { setDeliveryFee(fee); setIsPickup(pickup); go("payment"); }} />;
      case "payment":       return <PaymentMethodScreen cart={cart} deliveryFee={deliveryFee} isPickup={isPickup} onBack={() => go("deliveryMethod")} onNext={() => go("qris")} />;
      case "qris":          return <QrisScreen cart={cart} deliveryFee={deliveryFee} onBack={() => go("payment")} onPaid={() => { setHasActiveOrder(true); go("paymentSuccess"); }} />;
      case "paymentSuccess":return <PaymentSuccessScreen onHome={() => { setCart([]); goHome(); }} onTrack={() => { setCart([]); go("orderTracking"); }} />;
      case "orderTracking": return <OrderTrackingScreen onBack={goHome} onDriverAssigned={() => go("driverAssigned")} />;
      case "driverAssigned":return <DriverAssignedScreen onBack={() => go("orderTracking")} onLiveTrack={() => go("liveTracking")} />;
      case "liveTracking":  return <LiveTrackingScreen onBack={() => go("driverAssigned")} onDelivered={() => go("delivered")} />;
      case "delivered":     return <OrderDeliveredScreen cart={cart} onRate={() => go("rating")} onReorder={() => { go("main"); }} />;
      case "rating":        return <RatingScreen onBack={() => go("delivered")} onSubmit={() => go("ratingDone")} />;
      case "orderHistory":  return <OrderHistoryScreen onBack={goHome} onTrackOrder={() => go("orderTracking")} />;
      case "ratingDone":    return (
        <div className="flex flex-col items-center justify-center h-full gap-6 px-8" style={{ background: C.cream }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260 }}
            className="w-28 h-28 rounded-full flex items-center justify-center" style={{ background: C.lightGreen }}>
            <ThumbsUp size={52} color={C.green} />
          </motion.div>
          <div className="text-center">
            <h2 className="font-black text-2xl mb-2" style={{ color: C.dark }}>Terima Kasih!</h2>
            <p className="text-sm leading-relaxed" style={{ color: C.muted }}>Ulasan kamu membantu SEMMIE tumbuh dan terus berinovasi.</p>
          </div>
          <GreenBtn label="Kembali ke Home" onClick={() => { setHasActiveOrder(false); setCart([]); goHome(); }} />
        </div>
      );
      case "main": return (
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-hidden relative">
            {tab === "home" && <HomeScreen cart={cart} onAddToCart={addToCart} onProductSelect={p => { setSelectedProduct(p); go("productDetail"); }} onCartOpen={() => setCartOpen(true)} onViewOrders={() => go("orderHistory")} hasActiveOrder={hasActiveOrder} />}
            {tab === "impact" && <ImpactScreen />}
            {tab === "learn" && <LearnScreen />}
            {tab === "profile" && <ProfileScreen onOrderHistory={() => go("orderHistory")} />}
            <AnimatePresence>
              {cartOpen && (
                <>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black z-40" onClick={() => setCartOpen(false)} />
                  <CartSheet cart={cart} onClose={() => setCartOpen(false)} onUpdateQty={updateQty} onGoToCart={() => go("cart")} />
                </>
              )}
            </AnimatePresence>
          </div>
          <BottomNav active={tab} onChange={t => { setTab(t); setCartOpen(false); }} />
        </div>
      );
      default: return null;
    }
  }

  return (
    <div className="relative flex flex-col overflow-hidden size-full" style={{ background: C.cream, fontFamily: "Inter, sans-serif" }}>
      <AnimatePresence mode="wait">
        <motion.div key={screen} className="absolute inset-0 flex flex-col"
          initial={{ opacity: 0, x: ["splash","onboarding","auth"].includes(screen) ? 0 : 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}>
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

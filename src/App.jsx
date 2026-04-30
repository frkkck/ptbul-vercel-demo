
import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const trainers = [
  { id: 1, name: "Mert Kaya", title: "CrossFit & Strength Coach", location: "Kadıköy", rating: "4.9", reviews: 128, price: "1.250 TL", badge: "Elite PT", specialties: ["CrossFit", "Strength", "Conditioning"], about: "Fonksiyonel fitness, kuvvet gelişimi ve performans odaklı antrenmanlarda uzman. Başlangıç ve ileri seviye sporcularla çalışır.", available: ["Bugün 18:00", "Yarın 09:00", "Cuma 19:30"] },
  { id: 2, name: "Ece Demir", title: "Pilates & Mobility Coach", location: "Beşiktaş", rating: "4.8", reviews: 94, price: "950 TL", badge: "Pro PT", specialties: ["Pilates", "Mobility", "Posture"], about: "Mobilite, duruş düzeltme, pilates ve core güçlendirme alanlarında kişiye özel programlar hazırlar.", available: ["Bugün 20:00", "Yarın 12:00", "Cumartesi 10:30"] },
  { id: 3, name: "Can Arslan", title: "Fat Loss & Boxing Coach", location: "Ataşehir", rating: "4.7", reviews: 76, price: "1.100 TL", badge: "Verified", specialties: ["Yağ Yakımı", "Boxing", "HIIT"], about: "Yağ yakımı, boks kondisyonu ve kısa sürede forma girme hedefleri için yüksek tempolu antrenmanlar planlar.", available: ["Yarın 08:00", "Perşembe 18:30", "Pazar 11:00"] },
  { id: 4, name: "Selin Aksoy", title: "Online PT & Nutrition Coach", location: "Online", rating: "4.9", reviews: 156, price: "800 TL", badge: "Online Pro", specialties: ["Online PT", "Beslenme", "Yağ Yakımı"], about: "Online takip, haftalık check-in ve sürdürülebilir beslenme alışkanlıklarıyla sonuç odaklı ilerleme sağlar.", available: ["Bugün 21:00", "Yarın 14:00", "Cuma 08:30"] },
];

const demoPt = { email: "demo@ptbul.com", password: "123456", name: "Mert Kaya", title: "CrossFit & Strength Coach", location: "Kadıköy", rating: "4.9", profileCompletion: 86, monthlyRevenue: "38.750 TL", monthlySessions: 31, pendingRequests: 4, nextSession: "Bugün 18:00" };
const categories = ["Tümü", "CrossFit", "Pilates", "Boxing", "Yağ Yakımı", "Online PT"];
const ptAppointments = [
  { client: "Ayşe Yılmaz", type: "Birebir Strength", time: "Bugün 18:00", status: "Onaylandı", amount: "1.250 TL" },
  { client: "Berk Aydın", type: "CrossFit Başlangıç", time: "Yarın 09:00", status: "Bekliyor", amount: "1.250 TL" },
  { client: "Deniz Korkmaz", type: "Online Coaching", time: "Cuma 19:30", status: "Onaylandı", amount: "900 TL" },
];

function App() {
  const [page, setPage] = useState("home");
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("Tümü");
  const [selectedTrainer, setSelectedTrainer] = useState(trainers[0]);
  const [slot, setSlot] = useState(trainers[0].available[0]);
  const [isPtLoggedIn, setIsPtLoggedIn] = useState(false);
  const [ptTab, setPtTab] = useState("dashboard");

  const filtered = useMemo(() => trainers.filter(t => {
    const hay = `${t.name} ${t.title} ${t.location} ${t.specialties.join(" ")}`.toLowerCase();
    return (!query || hay.includes(query.toLowerCase())) &&
      (!location || t.location.toLowerCase().includes(location.toLowerCase())) &&
      (category === "Tümü" || t.specialties.includes(category) || t.title.includes(category));
  }), [query, location, category]);

  const openTrainer = (t) => { setSelectedTrainer(t); setSlot(t.available[0]); setPage("detail"); };

  return (
    <div className="app">
      <header className="header">
        <button className="brand" onClick={() => setPage("home")}><span className="logo">🐾</span><span><b>PtBuL</b><small>Find your beast mode</small></span></button>
        <nav>
          {[
            ["home","Ana Sayfa"],["trainers","PT Bul"],["pricing","PT Üyeliği"],["apply","PT Başvur"],["login", isPtLoggedIn ? "PT Panel" : "Giriş"]
          ].map(([k,l]) => <button key={k} className={page===k ? "active" : ""} onClick={() => setPage(k)}>{l}</button>)}
        </nav>
        <button className="cta" onClick={() => setPage("trainers")}>Hemen PT Bul</button>
      </header>

      {page === "home" && <Home setPage={setPage} query={query} setQuery={setQuery} location={location} setLocation={setLocation} openTrainer={openTrainer} />}
      {page === "trainers" && <Trainers filtered={filtered} query={query} setQuery={setQuery} location={location} setLocation={setLocation} category={category} setCategory={setCategory} openTrainer={openTrainer} />}
      {page === "detail" && <Detail trainer={selectedTrainer} setPage={setPage} slot={slot} setSlot={setSlot} />}
      {page === "booking" && <Booking trainer={selectedTrainer} slot={slot} setPage={setPage} />}
      {page === "pricing" && <Pricing setPage={setPage} />}
      {page === "apply" && <Apply />}
      {page === "login" && (isPtLoggedIn ? <PtPanel setIsPtLoggedIn={setIsPtLoggedIn} setPage={setPage} ptTab={ptTab} setPtTab={setPtTab} /> : <Login setIsPtLoggedIn={setIsPtLoggedIn} />)}

      <footer>© 2026 PtBuL. Tüm hakları saklıdır. <span>Gizlilik • Kullanım Şartları • İletişim</span></footer>
    </div>
  );
}

function Home({ setPage, query, setQuery, location, setLocation, openTrainer }) {
  return <><section className="hero"><div><span className="pill">🐕‍🦺 Onaylı Personal Trainer Pazaryeri</span><h1>Sana en yakın <em>Personal Trainer</em> burada.</h1><p>PtBuL; lokasyon, uzmanlık alanı, müsaitlik ve puana göre doğru antrenörü bulmanı sağlar. PT’ler için yeni müşteri, takvim ve ödeme yönetimi sunar.</p><div className="search"><input placeholder="CrossFit, pilates, yağ yakımı..." value={query} onChange={e=>setQuery(e.target.value)}/><input placeholder="Kadıköy, Beşiktaş..." value={location} onChange={e=>setLocation(e.target.value)}/><button onClick={()=>setPage("trainers")}>PT Bul</button></div><div className="chips">{categories.slice(1).map(c=><span key={c}>{c}</span>)}</div></div><div className="phone"><h3>Yakındaki PT’ler</h3>{trainers.slice(0,3).map(t=><TrainerCard key={t.id} trainer={t} onClick={()=>openTrainer(t)} compact />)}</div></section><How/><Pricing setPage={setPage}/></>;
}
function Trainers({ filtered, query, setQuery, location, setLocation, category, setCategory, openTrainer }) {
  return <section className="page"><span className="pill">🔎 PT Arama</span><h2>Antrenörünü seç, ilk dersini planla.</h2><div className="finder"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Uzmanlık veya PT adı"/><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Lokasyon"/><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></div><div className="grid">{filtered.map(t=><TrainerCard key={t.id} trainer={t} onClick={()=>openTrainer(t)} />)}</div></section>;
}
function TrainerCard({ trainer, onClick, compact }) {
  return <button className={`trainer ${compact ? "compact" : ""}`} onClick={onClick}><div className="avatar">{trainer.name[0]}</div><div><div className="row"><b>{trainer.name}</b><small>{trainer.badge}</small></div><p>{trainer.title}</p>{!compact && <p className="about">{trainer.about}</p>}<div className="meta"><span>⭐ {trainer.rating}</span><span>📍 {trainer.location}</span><b>{trainer.price}</b></div></div></button>;
}
function Detail({ trainer, setPage, slot, setSlot }) {
  return <section className="page"><button className="back" onClick={()=>setPage("trainers")}>← PT listesine dön</button><div className="detail"><div><div className="card heroCard"><div className="bigAvatar">{trainer.name[0]}</div><div><small className="tag">{trainer.badge}</small><h2>{trainer.name}</h2><p>{trainer.title} • {trainer.location}</p><div className="chips">{trainer.specialties.map(s=><span key={s}>{s}</span>)}</div></div></div><div className="card"><h3>Hakkında</h3><p>{trainer.about}</p></div></div><aside className="card"><small className="tag">RANDEVU OLUŞTUR</small><h2>{trainer.price}</h2>{trainer.available.map(a=><button key={a} onClick={()=>setSlot(a)} className={slot===a?"slot selected":"slot"}>{a}</button>)}<button className="full" onClick={()=>setPage("booking")}>Randevuya Devam Et</button></aside></div></section>;
}
function Booking({ trainer, slot, setPage }) {
  const [done,setDone]=useState(false);
  return <section className="page"><button className="back" onClick={()=>setPage("detail")}>← Detaya dön</button><div className="two"><div className="card"><h2>Randevu Özeti</h2>{[["PT",trainer.name],["Saat",slot],["Lokasyon",trainer.location],["Tutar",trainer.price]].map(([a,b])=><div className="summary" key={a}><span>{a}</span><b>{b}</b></div>)}</div><div className="card"><h2>Bilgilerini Gir</h2><input placeholder="Ad Soyad"/><input placeholder="Telefon"/><input placeholder="E-posta"/><button className="full" onClick={()=>setDone(true)}>Ödeme Simülasyonunu Tamamla</button>{done && <div className="success">✅ Randevu talebin alındı.</div>}</div></div></section>
}
function Pricing({ setPage }) {
  return <section className="two page"><div><h2>PT’ler için yeni müşteri kanalı.</h2><p>PtBuL Pro üyeliğiyle profilini öne çıkar, takvimini yönet, randevu al ve ödeme sürecini hızlandır.</p></div><div className="card"><small className="tag">PT PRO ÜYELİK</small><h2>999 TL <small>/ ay</small></h2><ul><li>✅ Onaylı PT profili</li><li>✅ Takvim yönetimi</li><li>✅ Öne çıkma ve rozet sistemi</li><li>✅ Komisyon bazlı gelir paylaşımı</li></ul><button className="full" onClick={()=>setPage("apply")}>PT Olarak Başvur</button></div></section>;
}
function Apply(){return <section className="page"><span className="pill">🏋️ PT Başvuru</span><h2>PtBuL’da yerini al.</h2><div className="two"><div className="card"><input placeholder="Ad Soyad"/><input placeholder="Telefon"/><input placeholder="E-posta"/><input placeholder="Uzmanlık"/><textarea placeholder="Deneyimini yaz"/><button className="full">Başvuruyu Gönder</button></div><div className="card"><h3>PT Panelinde Neler Var?</h3><ul><li>✅ Profil yönetimi</li><li>✅ Randevu kontrolü</li><li>✅ Kazanç takibi</li><li>✅ Yorum yönetimi</li></ul></div></div></section>}
function Login({setIsPtLoggedIn}){return <section className="login"><div className="card"><span className="logo">🐾</span><h2>PtBuL Giriş</h2><p>Demo PT hesabı: demo@ptbul.com / 123456</p><input defaultValue={demoPt.email}/><input defaultValue={demoPt.password} type="password"/><button className="full" onClick={()=>setIsPtLoggedIn(true)}>Demo PT Hesabıyla Giriş Yap</button></div></section>}
function PtPanel({setIsPtLoggedIn,setPage,ptTab,setPtTab}) {
  const tabs=[["dashboard","Özet"],["appointments","Randevular"],["earnings","Kazançlar"],["profile","Profil"],["reviews","Yorumlar"]];
  return <section className="page"><div className="panelHead"><div><span className="pill">🐾 PT Panel</span><h2>Hoş geldin, {demoPt.name}</h2><p>{demoPt.title} • {demoPt.location}</p></div><button className="back" onClick={()=>{setIsPtLoggedIn(false);setPage("home")}}>Çıkış Yap</button></div><div className="tabs">{tabs.map(([k,l])=><button key={k} onClick={()=>setPtTab(k)} className={ptTab===k?"selected":""}>{l}</button>)}</div>{ptTab==="dashboard"&&<div><div className="metrics"><Metric t="Aylık Kazanç" v={demoPt.monthlyRevenue}/><Metric t="Ders Sayısı" v={demoPt.monthlySessions}/><Metric t="Bekleyen Talep" v={demoPt.pendingRequests}/><Metric t="Profil Gücü" v={`%${demoPt.profileCompletion}`}/></div><div className="two"><div className="card"><h3>Sıradaki Ders</h3><h2>{demoPt.nextSession}</h2><p>Ayşe Yılmaz ile Birebir Strength seansı.</p></div><div className="card"><h3>Bugünün Aksiyonları</h3><ul><li>✅ 2 talebi onayla</li><li>✅ Cumartesi saatlerini güncelle</li><li>✅ 1 yoruma cevap ver</li></ul></div></div></div>}{ptTab==="appointments"&&<div className="card"><h3>Randevular</h3>{ptAppointments.map(a=><div className="appt" key={a.client}><b>{a.client}</b><span>{a.time}</span><small>{a.status}</small><b>{a.amount}</b></div>)}</div>}{ptTab==="earnings"&&<div className="card"><h3>Kazanç Özeti</h3><h2>38.750 TL</h2><p>Bu ay tamamlanan derslerden oluşan brüt kazanç.</p></div>}{ptTab==="profile"&&<div className="two"><div className="card"><input defaultValue={demoPt.name}/><input defaultValue={demoPt.title}/><input defaultValue={demoPt.location}/><textarea defaultValue="Fonksiyonel fitness ve kuvvet gelişimi uzmanı."/><button className="full">Profili Kaydet</button></div><div className="card"><TrainerCard trainer={trainers[0]} onClick={()=>{}}/><div className="success">Profil tamamlanma oranı: %{demoPt.profileCompletion}</div></div></div>}{ptTab==="reviews"&&<div className="card"><h3>Yorumlar</h3><p>⭐ 5.0 — Program çok net, motivasyonu yüksek ve takip sistemi güçlü.</p><p>⭐ 4.8 — İlk derste bile eksiklerimi çok iyi analiz etti.</p></div>}</section>
}
function Metric({t,v}){return <div className="metric"><small>{t}</small><b>{v}</b></div>}
function How(){return <section className="how"><h2>Basit, hızlı, güvenli.</h2><div className="grid3">{["🔎 PT Ara","📅 Randevu Al","💪 Güvenli Başla"].map(x=><div className="card" key={x}><h3>{x}</h3><p>Kullanıcı antrenör bulur, PT müşteri kazanır, PtBuL süreci yönetir.</p></div>)}</div></section>}

createRoot(document.getElementById("root")).render(<App />);

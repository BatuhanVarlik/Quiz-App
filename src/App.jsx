import { useState, useEffect, useCallback } from 'react';
import './App.css';

function App() {
  const [sorular, setSorular] = useState([]);
  const [aktifSoruIndeksi, setAktifSoruIndeksi] = useState(0);
  const [skor, setSkor] = useState(0);
  const [testBitti, setTestBitti] = useState(false);
  const [secilenCevap, setSecilenCevap] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [testBasladi, setTestBasladi] = useState(false);
  const [secilenZorluk, setSecilenZorluk] = useState('');
  const [secilenKategori, setSecilenKategori] = useState('');

  // Quiz kategorileri
  const kategoriler = [
    { id: 21, ad: 'Spor' },
    { id: 11, ad: 'Film' },
    { id: 9, ad: 'Genel Kültür' },
    { id: 23, ad: 'Tarih' },
    { id: 22, ad: 'Coğrafya' },
  ];

  // Zorluk seviyeleri
  const zorlukSeviyeleri = [
    { id: 'easy', ad: 'Kolay' },
    { id: 'medium', ad: 'Orta' },
    { id: 'hard', ad: 'Zor' },
  ];

  const diziKaristir = (dizi) => {
    const yeniDizi = [...dizi];
    for (let i = yeniDizi.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [yeniDizi[i], yeniDizi[j]] = [yeniDizi[j], yeniDizi[i]];
    }
    return yeniDizi;
  };

  const sorulariGetir = useCallback(async () => {
    if (!secilenKategori || !secilenZorluk) return;
    
    try {
      setYukleniyor(true);
      const response = await fetch(
        `https://opentdb.com/api.php?amount=10&category=${secilenKategori}&difficulty=${secilenZorluk}&type=multiple&encode=url3986`
      );
      const data = await response.json();

      const formatlanmisSorular = data.results.map((soru) => ({
        soruMetni: decodeURIComponent(soru.question),
        cevapSecenekleri: diziKaristir([
          { cevapMetni: decodeURIComponent(soru.correct_answer), isCorrect: true },
          ...soru.incorrect_answers.map((cevap) => ({
            cevapMetni: decodeURIComponent(cevap),
            isCorrect: false,
          })),
        ]),
      }));

      setSorular(formatlanmisSorular);
      setYukleniyor(false);
    } catch (error) {
      console.error('Sorular yüklenirken hata oluştu:', error);
      setYukleniyor(false);
    }
  }, [secilenKategori, secilenZorluk]);

  // Test başladığında soruları getir
  useEffect(() => {
    if (testBasladi) {
      sorulariGetir();
    }
  }, [testBasladi, sorulariGetir]);

  const handleCevapClick = (isCorrect, index) => {
    if (secilenCevap !== null) return;

    setSecilenCevap(index);
    if (isCorrect) {
      setSkor((oncekiSkor) => oncekiSkor + 1);
    }

    setTimeout(() => {
      const sonrakiSoruIndeksi = aktifSoruIndeksi + 1;
      if (sonrakiSoruIndeksi < sorular.length) {
        setAktifSoruIndeksi(sonrakiSoruIndeksi);
        setSecilenCevap(null);
      } else {
        setTestBitti(true);
      }
    }, 1500);
  };


  const getButtonClass = (secenek, index) => {
    if (secilenCevap === null) {
      return 'cevap-butonu';
    }
    if (secenek.isCorrect) {
      return 'cevap-butonu correct';
    }
    if (index === secilenCevap && !secenek.isCorrect) {
      return 'cevap-butonu incorrect';
    }
    return 'cevap-butonu';
  };

  if (!testBasladi) {
    return (
      <div className="app-container">
        <div className="baslangic-ekrani">
          <h2>Quiz Ayarları</h2>
          <div className="secim-alani">
            <select 
              value={secilenKategori} 
              onChange={(e) => setSecilenKategori(e.target.value)}
            >
              <option value="">Kategori Seçin</option>
              {kategoriler.map(kategori => (
                <option key={kategori.id} value={kategori.id}>
                  {kategori.ad}
                </option>
              ))}
            </select>
            <select 
              value={secilenZorluk} 
              onChange={(e) => setSecilenZorluk(e.target.value)}
            >
              <option value="">Zorluk Seviyesi Seçin</option>
              {zorlukSeviyeleri.map(zorluk => (
                <option key={zorluk.id} value={zorluk.id}>
                  {zorluk.ad}
                </option>
              ))}
            </select>
            <button 
              onClick={() => {
                if (secilenKategori && secilenZorluk) {
                  setTestBasladi(true);
                  sorulariGetir();
                } else {
                  alert('Lütfen kategori ve zorluk seviyesi seçin!');
                }
              }}
              className="basla-butonu"
            >
              Teste Başla
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (yukleniyor) {
    return (
      <div className="app-container">
        <div className="quiz-container">
          <div className="yukleniyor">
            <h2>Sorular Yükleniyor...</h2>
            <p>Lütfen bekleyin</p>
          </div>
        </div>
      </div>
    );
  }

  if (testBitti) {
    return (
      <div className="app-container">
        <div className="skor-ekrani">
          <h2>Testi tamamladınız!</h2>
          <p>
            {sorular.length} soru üzerinden {skor} doğru yaptınız.
          </p>
          <button 
            onClick={() => {
              setTestBasladi(false);
              setTestBitti(false);
              setSkor(0);
              setAktifSoruIndeksi(0);
              setSecilenCevap(null);
              setSorular([]);
            }}
          >
            Yeni Test
          </button>
        </div>
      </div>
    );
  }

  const aktifSoru = sorular[aktifSoruIndeksi];

  return aktifSoru ? (
    <div className="app-container">
      <div className="quiz-container">
        <div className="soru-bolumu">
          <div className="soru-sayisi">
            <span>Soru {aktifSoruIndeksi + 1}</span> / {sorular.length}
          </div>
          <div className="soru-metni">{aktifSoru.soruMetni}</div>
        </div>

        <div className="cevap-bolumu">
          {aktifSoru.cevapSecenekleri.map((secenek, index) => (
            <button
              key={index}
              className={getButtonClass(secenek, index)}
              onClick={() => handleCevapClick(secenek.isCorrect, index)}
              disabled={secilenCevap !== null}
            >
              {secenek.cevapMetni}
            </button>
          ))}
        </div>
      </div>
    </div>
  ) : null;
}

export default App;
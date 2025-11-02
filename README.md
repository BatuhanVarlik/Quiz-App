# React Quiz Uygulaması

Bu proje, React ve Vite kullanılarak geliştirilmiş interaktif bir quiz uygulamasıdır. Kullanıcılar farklı kategorilerde ve zorluk seviyelerinde sorular çözebilir.

## Özellikler

- **Kategori Seçimi**: Spor, Film, Genel Kültür, Tarih ve Coğrafya kategorilerinden seçim yapabilme
- **Zorluk Seviyesi**: Kolay, Orta ve Zor seviyelerde sorular
- **Dinamik Soru Yükleme**: OpenTrivia DB API entegrasyonu ile çeşitli sorular
- **Anlık Geri Bildirim**: Doğru/yanlış cevaplarda renk değişimi ile görsel geri bildirim
- **Skor Takibi**: Test boyunca anlık skor gösterimi
- **Modern Arayüz**: Koyu tema ve kullanıcı dostu tasarım

## Kullanılan Teknolojiler

- React
- Vite
- OpenTrivia DB API
- CSS3 (Modern animasyonlar ve geçişler)

## Proje Yapısı

### State Yönetimi
```jsx
// Ana state değişkenleri
const [sorular, setSorular] = useState([]);
const [aktifSoruIndeksi, setAktifSoruIndeksi] = useState(0);
const [skor, setSkor] = useState(0);
const [testBitti, setTestBitti] = useState(false);
const [secilenCevap, setSecilenCevap] = useState(null);
const [testBasladi, setTestBasladi] = useState(false);
const [secilenZorluk, setSecilenZorluk] = useState('');
const [secilenKategori, setSecilenKategori] = useState('');
```

### API Entegrasyonu
```jsx
const sorulariGetir = useCallback(async () => {
  if (!secilenKategori || !secilenZorluk) return;
  
  try {
    const response = await fetch(
      `https://opentdb.com/api.php?amount=10&category=${secilenKategori}&difficulty=${secilenZorluk}&type=multiple&encode=url3986`
    );
    const data = await response.json();
    // Soruların işlenmesi...
  } catch (error) {
    console.error('Sorular yüklenirken hata oluştu:', error);
  }
}, [secilenKategori, secilenZorluk]);

## Kurulum ve Çalıştırma

1. Projeyi klonlayın:
```bash
git clone https://github.com/BatuhanVarlik/Quiz-App.git
```

2. Proje dizinine gidin:
```bash
cd Quiz-App
```

3. Bağımlılıkları yükleyin:
```bash
npm install
```

4. Uygulamayı başlatın:
```bash
npm run dev
```

## Kullanım

1. Başlangıç ekranından bir kategori seçin
2. Zorluk seviyesi belirleyin
3. "Teste Başla" butonuna tıklayın
4. Her soru için doğru olduğunu düşündüğünüz cevabı seçin
5. Test bitiminde skorunuzu görün ve dilerseniz yeni bir test başlatın

## Özellikler ve İyileştirmeler

- [x] Kategori seçimi
- [x] Zorluk seviyesi seçimi
- [x] API entegrasyonu
- [x] Dinamik soru yükleme
- [x] Anlık geri bildirim
- [x] Modern UI tasarımı
- [ ] Çoklu dil desteği
- [ ] Kullanıcı profili ve skor kaydetme
- [ ] Liderlik tablosu

## Katkıda Bulunma

1. Bu depoyu fork edin
2. Yeni bir özellik dalı oluşturun (`git checkout -b yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Dalınıza push yapın (`git push origin yeni-ozellik`)
5. Bir Pull Request oluşturun

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Daha fazla bilgi için [LICENSE](LICENSE) dosyasına bakın.
- Kullanıcının cevabı seçtikten sonra doğru/yanlış cevabı görmesi için 1.5 saniyelik bir gecikme eklenmiştir.

```jsx
setTimeout(() => {
  const sonrakiSoruIndeksi = aktifSoruIndeksi + 1;
  if (sonrakiSoruIndeksi < soruBankasi.length) {
    setAktifSoruIndeksi(sonrakiSoruIndeksi);
    setSecilenCevap(null);
  } else {
    setTestBitti(true);
  }
}, 1500);
```

## Öğrenilenler
- React'te state yönetimi ve `useState` hook'unun kullanımı
- Event handling ile kullanıcı etkileşimlerinin yönetimi
- Koşullu görüntüleme ile farklı ekranların dinamik olarak değiştirilmesi
- CSS ile dinamik sınıf atama ve stil yönetimi
- `setTimeout` kullanarak zamanlama işlemleri

## Geliştirme Fikirleri
- Daha fazla soru eklenebilir.
- Zamanlayıcı eklenerek her soruya bir süre sınırı getirilebilir.
- Kullanıcıya doğru/yanlış cevapların detaylı açıklaması gösterilebilir.
- Soru bankası bir API'den alınarak dinamik hale getirilebilir.

## Projeyi Çalıştırma
1. Projeyi klonlayın:
```bash
git clone <repository-url>
```
2. Bağımlılıkları yükleyin:
```bash
npm install
```
3. Uygulamayı başlatın:
```bash
npm run dev
```
4. Tarayıcınızda `http://localhost:5173` adresine gidin.

## Sonuç
Bu proje, React öğrenme sürecinde temel konseptleri anlamak ve uygulamak için harika bir başlangıçtır. Daha fazla özellik ekleyerek ve projeyi geliştirerek React bilginizi derinleştirebilirsiniz.

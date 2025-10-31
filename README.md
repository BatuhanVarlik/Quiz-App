# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# React Quiz Uygulaması

Bu proje, React kullanarak basit bir quiz uygulaması geliştirme sürecini öğrenmek ve uygulamak için oluşturulmuştur. Aşağıda, uygulamanın nasıl çalıştığı ve hangi React konseptlerini içerdiği açıklanmıştır.

## Proje Özeti

Bu uygulama, kullanıcıların soruları cevaplayarak puan topladığı bir quiz oyunudur. Her soru için dört seçenek sunulur ve kullanıcı doğru cevabı seçtiğinde puan kazanır. Yanlış cevap verildiğinde doğru cevap gösterilir. Tüm sorular cevaplandıktan sonra toplam skor görüntülenir.

## Kullanılan React Konseptleri

### 1. **State Yönetimi**
- **useState Hook'u**: Uygulamada `useState` hook'u, aşağıdaki durumları yönetmek için kullanılmıştır:
  - `aktifSoruIndeksi`: Şu anda görüntülenen sorunun indeksini tutar.
  - `skor`: Kullanıcının doğru cevap sayısını tutar.
  - `testBitti`: Testin tamamlanıp tamamlanmadığını kontrol eder.
  - `secilenCevap`: Kullanıcının seçtiği cevabın indeksini tutar.

```jsx
const [aktifSoruIndeksi, setAktifSoruIndeksi] = useState(0);
const [skor, setSkor] = useState(0);
const [testBitti, setTestBitti] = useState(false);
const [secilenCevap, setSecilenCevap] = useState(null);
```

### 2. **Event Handling (Olay Yönetimi)**
- Kullanıcı bir cevap seçtiğinde, `onClick` olayı tetiklenir ve `handleCevapClick` fonksiyonu çalışır.
- Bu fonksiyon, doğru cevabı kontrol eder, skoru günceller ve bir süre sonra bir sonraki soruya geçer.

```jsx
const handleCevapClick = (isCorrect, index) => {
  if (secilenCevap !== null) return;
  setSecilenCevap(index);
  if (isCorrect) {
    setSkor(skor + 1);
  }
  setTimeout(() => {
    const sonrakiSoruIndeksi = aktifSoruIndeksi + 1;
    if (sonrakiSoruIndeksi < soruBankasi.length) {
      setAktifSoruIndeksi(sonrakiSoruIndeksi);
      setSecilenCevap(null);
    } else {
      setTestBitti(true);
    }
  }, 1500);
};
```

### 3. **Conditional Rendering (Koşullu Görüntüleme)**
- Test tamamlandığında skor ekranı gösterilir, aksi takdirde soru ekranı görüntülenir.

```jsx
if (testBitti) {
  return (
    <div className="skor-ekrani">
      <h2>Testi tamamladınız!</h2>
      <p>{soruBankasi.length} soru üzerinden {skor} doğru yaptınız.</p>
      <button onClick={handleYenidenBasla}>Yeniden Başla</button>
    </div>
  );
}
```

### 4. **CSS ile Dinamik Sınıflar**
- Kullanıcının seçimine göre butonların arka plan rengi değişir:
  - Doğru cevap: Yeşil
  - Yanlış cevap: Kırmızı

```jsx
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
```

### 5. **setTimeout ile Zamanlama**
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

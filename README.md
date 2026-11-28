# Staj ve İş İlanı Panosu

**Hazırlayan:** Yunus Mert Gürcan  
**Yayın adresi:** https://yunusgurcan.github.io/webtek-ilan-panosu/

## Adımlarda yaptıklarım

0. GitHub'da herkese açık bir depo oluşturdum. İlk HTML sayfasını gönderdim ve GitHub Pages yayınını açtım.

1. Sayfayı header, main, section ve footer öğeleriyle düzenledim. İlanlar ve Başvuru bağlantılarının ilgili bölümlere gittiğini denedim.

2. Başvuru formuna zorunlu alanları ve uygun giriş türlerini ekledim. Hatalı telefon ve URL girişlerinde tarayıcının uyarı verdiğini, geçerli gönderimde ise formun temizlendiğini gördüm.

3. Ana renk için CSS değişkenleri kullandım ve ödevdeki kurala göre ton değerini 71 yaptım. DevTools'ta tonu geçici olarak değiştirerek başlıkların, bağlantıların ve düğmenin rengini kontrol ettim.

4. İlanlar için duyarlı bir CSS ızgarası kurdum. Deneme kartlarıyla 375, 768 ve 1200 piksel genişliklerde sırasıyla 1, 2 ve 3 sütun oluştuğunu gördüm.

5. Verilen JavaScript iskeletini tamamlayıp ilanları JSON dosyasından yükledim. İki hayali ilan ekledim; 404, eksik await ve bozuk JSON durumlarında görünen hataları denedim.

6. Alan seçimini ve pozisyon ya da firma aramasını birlikte çalışacak şekilde ekledim. Veri alanında STAJ araması tek ilan gösterdi; eşleşme olmadığında boş durum iletisi çıktı.

7. Kartlara başvuracaklar listesine ekleme ve çıkarma düğmeleri koydum. Seçili ilan kimliklerini localStorage içinde sakladım ve sayfayı yenileyince listenin korunduğunu gördüm.

8. İlanları getiren kodu veri.js modülüne taşıdım. type="module" kaldırıldığında oluşan import hatasını ve düzeltince dosyaların yeniden yüklendiğini inceledim.


## Yapay zekâ kullanımı

Ödev yönergelerini anlamak, HTML/CSS/JavaScript kodunu hazırlamak ve karşılaştığım hataları açıklamak için OpenAI Codex kullandım. Dosyaları VS Code'da düzenledim; form doğrulamasını, duyarlı ızgarayı, veri hatalarını ve localStorage davranışını Live Server ile DevTools üzerinde kendim denedim.
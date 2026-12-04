# Osmanlıca Transkriptli Belgeler

Bu klasör, Osmanlı Türkçesi transkripti bulunan belgelerden oluşan bağımsız, statik bir katalog üretir. Belge inceleyicisi ana projedeki transkript, yakınlaştırma, kaynakça ve atıf arayüzünü kullanır; statik sürümde IIIF sunucusu yerine belgenin kaynak görselini açar.

## Oluşturma

Proje kökünde çalıştırın:

```bash
npm run build:ottoman-static
```

Yayınlanmaya hazır dosyalar `ottoman-transcripts/dist/` içine yazılır. Bu klasör statik barındırmaya yüklenebilir; çalışma sırasında SQLite veya uygulama API sunucusu gerekmez. Kaynak görseller kendi arşivlerinin adreslerinden yüklendiği için internet bağlantısı gerekir.

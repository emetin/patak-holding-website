# Patak Holdings — yerel geliştirme

Bu proje, resmi Payload website şablonunun v3.90.2 sürümünden hazırlanmıştır.
Kaynak: https://github.com/payloadcms/payload/tree/v3.90.2/templates/website
Kaynak commit: 6254c3bf561a205223849a6497d7dae824d4e81b
Kişisel fork: https://github.com/emetin/payload

## Çalıştırma

Bu klasörde PowerShell açın:

```powershell
pnpm install
pnpm dev
```

Site: http://localhost:3000
Yönetim: http://localhost:3000/admin

İlk yönetici hesabınızı yönetim ekranından kendiniz oluşturun.
İlk çalıştırmada resmi MongoDB dağıtımı indirilir. Yerel MongoDB yalnızca
127.0.0.1:27018 üzerinde çalışır. Veriler `.local/mongodb`, indirilen program
`.local/mongodb-binaries`, medya `public/media` klasöründe tutulur.
Terminalde Ctrl+C ile kapatın. Aynı projeyi iki terminalde eşzamanlı başlatmayın.
Yerel veritabanı geliştirme içindir; üretim verisi saklamayın.

`.env` içinde benzersiz yerel sırlar oluşturuldu. Bu dosya, veritabanı ve medya
Git'e eklenmez. `.env.example` yalnızca örnek değerleri içerir.

Harici MongoDB kullanılırsa `.env` içindeki DATABASE_URL değiştirilir ve
`pnpm dev:external` çalıştırılır. `pnpm build` ve `pnpm start` harici/çalışan
veritabanı bağlantısı gerektirir.

## Klasörlerin amacı

Komşu `payload-upstream` klasörü kişisel fork ve upstream bağlantıları olan
seyrek kaynak checkout'udur; Payload çekirdeğini geliştirmek için değildir.
Bu `patak-website` klasörü bağımsız, sürümleri sabitlenmiş uygulamadır.
Kendi yerel Git deposu vardır; henüz uzak bir uygulama deposuna gönderilmedi.

## Vercel'e geçiş

Uygulama için ayrı GitHub deposu hazırlamak, Vercel'in repo kökünden doğrudan
derleme yapmasını sağlar. Payload çekirdeğinin monoreposunu Vercel'e bağlamayın.

1. Üretim MongoDB bağlantısı (örn. MongoDB Atlas) kurulur. PostgreSQL tercih
   edilirse Payload adapter ve migration planı değiştirilir.
2. Medya için Vercel Blob veya S3 adapter eklenir. Mevcut yerel dosya depolama
   Vercel'de kalıcı değildir; bu adım tamamlanmadan üretime çıkılmaz.
3. Üretime özel DATABASE_URL, PAYLOAD_SECRET, CRON_SECRET, PREVIEW_SECRET ve
   NEXT_PUBLIC_SERVER_URL tanımlanır. Yerel sırları üretimde yeniden kullanmayın.
4. Vercel preview ortamında build, CMS içerik işlemleri, medya, önizleme,
   revalidation ve formlar doğrulanır. Sonra alan adı yönlendirilir.

## Sonraki çalışma

Marka ve içerik envanteri → sayfa/CMS modeli → tasarım → içerik aktarımı →
SEO/yönlendirmeler → Vercel preview ve yayın.
Şu anda resmi şablon korunmuştur; Patak marka tasarımı ve içerik aktarımı
henüz uygulanmamıştır.

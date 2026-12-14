# Yapay zekâ uygulamaları için Domainiom

[Domainiom](https://domainiom.com/tr)'u Claude, ChatGPT, Codex, Gemini, Cursor, VS Code ve diğer yapay
zekâ uygulamalarından kullanın. Bir ismin boşta olup olmadığına bakın, 140+ kayıt firmasının fiyatlarını
karşılaştırın, DNS, SSL ve e-posta ayarlarını denetleyin; domainlerinizi, sertifikalarınızı, hosting
yenilemelerinizi, izleme listenizi ve fiyat alarmlarınızı düz cümlelerle yönetin.

Bu repoda her uygulama için bağlantı ayarları, plugin destekleyen uygulamalar için bir plugin ve yapay
zekâya domain işlerini iyi yapmayı öğreten **yedi skill** bulunur.

**[English →](README.md)**

```text
Sunucu  https://api.domainiom.com/mcp      (MCP, streamable HTTP)
Giriş   Tarayıcıda OAuth. API anahtarı yok.  Ücretsiz dahil her planda çalışır.
```

## Neler sorabilirsiniz

- "Kahve dükkanım için .com.tr isim bul, yıllık 300 TL'yi geçmesin."
- ".io'yu 3 yıl tutacaksam en ucuz nerede? Kupon var mı?"
- "Önümüzdeki 90 günde neler yenileniyor, toplam ne tutar?"
- "example.com'dan giden e-postalar neden spama düşüyor?"
- "Bu hafta düşen kısa, kahveyle ilgili .com isimler."
- "roastly.com boşa çıkınca haber ver."

Yapay zekâ sizin adınıza, planınızın limitleri içinde ve bağlanırken işaretlediğiniz izinlerle çalışır.
Silme ayrı bir izindir ve varsayılan olarak hiçbir zaman işaretli gelmez. Ödeme, şifre, iki adımlı
doğrulama, hesap silme ve Telegram bağlama panelde kalır.

## Kurulum

Sunucuyu ekledikten sonra uygulama, giriş yapmanız ve izinleri seçmeniz için Domainiom'u tarayıcıda bir
kez açar. Bağlı uygulamaları [panelde](https://app.domainiom.com/settings?tab=apps) **Ayarlar → AI
uygulamaları** altından istediğiniz zaman kesebilirsiniz.

| Uygulama | Nasıl |
|---|---|
| Claude (claude.ai, Desktop) | [Claude dizinindeki sayfasından](https://claude.ai/plugins/id/plugin_01XCF6rjMtvvh4752VhTtszM) **Ekle**; ya da Ayarlar → **Connectors** → **Add custom connector** → `https://api.domainiom.com/mcp` |
| Claude Code | [Claude plugin dizininden](https://claude.ai/customize/plugins/id/896d0ff7-7fae-4392-9fde-1a93010f3c5f%40anthropic-plugin-directory) ya da `/plugin marketplace add Domainiom/domainiom-ai`, sonra `/plugin install domainiom@domainiom`; ardından `/mcp` → Authenticate |
| ChatGPT | [chatgpt.com/plugins](https://chatgpt.com/plugins) → **+** → **Add custom MCP server** → URL ve OAuth |
| Codex | `codex plugin marketplace add Domainiom/domainiom-ai`, sonra `/plugins`; ya da `codex mcp add domainiom --url https://api.domainiom.com/mcp` ve `codex mcp login domainiom` |
| Gemini CLI | `gemini extensions install https://github.com/Domainiom/domainiom-ai` |
| Antigravity | `agy plugin install https://github.com/Domainiom/domainiom-ai` |
| Cursor (Grok Build) | README'deki **Add to Cursor** düğmesi ya da [`configs/cursor.mcp.json`](configs/cursor.mcp.json) |
| VS Code (Copilot) | README'deki **Install in VS Code** düğmesi ya da [`configs/vscode.mcp.json`](configs/vscode.mcp.json) |
| Devin, Zed, Goose, Cline, LM Studio | [`configs/`](configs) klasöründeki hazır dosyalar |

Ayrıntılar ve Claude Code komutları için [İngilizce README](README.md#set-up).

Skill'leri plugin kullanmayan uygulamalara kopyalamak için: `./scripts/install-skills.sh` (Codex, Cursor,
Gemini, Antigravity, Zed, Devin), `./scripts/install-skills.sh claude`, `./scripts/install-skills.sh copilot`.

## Skill'ler

| Skill | Yapay zekâya öğrettiği |
|---|---|
| `domainiom` | 46 aracı güvenle kullanmak: izinler, plan limitleri, id'ler, hatalar, firma linkleri |
| `domain-name-finder` | İsim brief'i, üretme, kontrol ve sıralama; Türkçe isimler |
| `domain-price-compare` | Kayıt, yenileme ve transfer için en ucuz yer; 3 yıllık maliyet; kuponlar |
| `domain-portfolio` | İçe aktarma, yenileme takvimi ve maliyet tahmini, etiketler, temizlik |
| `domain-health-check` | WHOIS, DNS, yayılım, SSL ve SPF/DKIM/DMARC denetimi ve çözümler |
| `expired-domain-hunter` | Süresi dolan domainler: filtreler, aday değerlendirme, kayıtlı aramalar |
| `domain-watch-alerts` | İzleme listesi, fiyat alarmları ve bildirim özeti |

## Firma linkleri

Yapay zekâ sizi bir kayıt firmasına yönlendirirken araçların döndürdüğü Domainiom linklerini
(`domainiom.com/go/…`) kullanır. Domainiom firmadan komisyon alabilir; ödediğiniz fiyat değişmez.

Sorular: info@domainiom.com · Lisans: MIT

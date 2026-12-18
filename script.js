(() => {
    "use strict";

    const translations = {
        tr: {
            page_title: "İyi Ki — Gizlilik Politikası",
            meta_description:
                "İyi Ki doğum günü hatırlatma uygulamasının gizlilik politikası. Verileriniz yalnızca cihazınızda saklanır, buluta aktarılmaz ve üçüncü taraflarla paylaşılmaz.",
            skip_to_content: "İçeriğe geç",
            brand_name: "İyi Ki",
            brand_subtitle: "Gizlilik Politikası",
            lang_group_label: "Dil seçimi",
            print_label: "Yazdır",
            print_aria: "Gizlilik politikasını yazdır",
            hero_badge: "Gizlilik Öncelikli Tasarım",
            hero_title: "İyi Ki — Gizlilik Politikası",
            hero_lead:
                "İyi Ki, doğum günlerini kolayca takip etmenizi sağlayan bir mobil uygulamadır. Kullanıcı gizliliğine saygı duyar; verilerinizi yalnızca cihazınızda tutar ve sunuculara aktarmaz.",
            meta_updated_label: "Son Güncelleme:",
            meta_updated_date: "11 Şubat 2026",
            meta_scope: "Çevrimdışı & Yerel Depolama",
            card_local_title: "%100 Cihaz İçi Depolama",
            card_local_desc:
                "Eklediğiniz ad, soyad ve doğum tarihi bilgileri yalnızca kendi cihazınızın güvenli depolama alanında saklanır.",
            card_noads_title: "Takip ve Veri Satışı Yok",
            card_noads_desc:
                "Kişisel verileriniz uzak sunuculara gönderilmez, üçüncü taraflara satılmaz ve reklam amacıyla paylaşılmaz.",
            card_perms_title: "Minimum İzin İlkesi",
            card_perms_desc:
                "Uygulama yalnızca doğum günü hatırlatmaları için gerekli olan yerel bildirimleri kullanır; konum veya kamera istemez.",
            toc_title: "İçindekiler",
            toc_1: "Toplanan Bilgiler",
            toc_2: "Verilerin İşlenme Amacı",
            toc_3: "Veri Saklama ve Güvenlik",
            toc_4: "Üçüncü Taraf Paylaşımı",
            toc_5: "Kullanıcı Hakları",
            toc_6: "Politika Değişiklikleri",
            toc_7: "İletişim",
            s1_title: "1. Toplanan Bilgiler",
            s1_intro:
                "İyi Ki uygulamasının temel amacı doğum günlerini takip etmektir. Uygulama yalnızca şu verileri işler:",
            s1_item_1:
                "<strong>Kullanıcı Tarafından Sağlanan Veriler:</strong> Uygulama içine manuel olarak kaydettiğiniz ad, soyad ve doğum tarihi bilgileri.",
            s1_item_2:
                "<strong>Teknik Hata Kayıtları:</strong> Uygulamanın çökmesi durumunda kararlılığı artırmak amacıyla oluşturulan anonim teknik hata raporları.",
            s2_title: "2. Verilerin İşlenme Amacı",
            s2_intro: "İşlenen sınırlı veriler yalnızca aşağıdaki amaçlar doğrultusunda kullanılır:",
            s2_item_1: "Cihazınızda yerel bildirimler aracılığıyla doğum günlerini zamanında hatırlatmak.",
            s2_item_2: "Uygulama performansını ve kararlılığını iyileştirmek.",
            s3_title: "3. Veri Saklama ve Güvenlik",
            s3_intro:
                'İyi Ki uygulaması "Security by Design" (Tasarımdan İtibaren Güvenlik) prensiplerini benimser:',
            s3_item_1:
                "<strong>Yerel Depolama:</strong> Kaydedilen veriler yalnızca cihazınızın güvenli depolama alanında tutulur.",
            s3_item_2:
                "<strong>Bulut Aktarımı Yok:</strong> Doğum günü kayıtlarınız hiçbir uzak sunucuya veya bulut ortamına gönderilmez.",
            s3_item_3:
                "<strong>Erişim Kontrolü:</strong> Uygulama, işleviyle ilgisi olmayan gereksiz sistem izinlerini (Konum, Kamera, Mikrofon vb.) talep etmez.",
            s4_title: "4. Üçüncü Taraf Paylaşımı",
            s4_body:
                "Verileriniz hiçbir şart altında üçüncü şahıslara veya kurumlara satılmaz, kiralanmaz ve ticari amaçlarla paylaşılmaz.",
            s5_title: "5. Kullanıcı Hakları ve Veri Silme",
            s5_body:
                "Verileriniz üzerinde tam kontrole sahipsiniz. Uygulama içindeki kayıtları dilediğiniz zaman silebilir veya uygulamayı cihazınızdan kaldırarak tüm yerel verilerin kalıcı olarak silinmesini sağlayabilirsiniz.",
            s6_title: "6. Politika Değişiklikleri",
            s6_body:
                'Bu gizlilik politikası gerektiğinde güncellenebilir. Yapılan değişiklikler bu sayfada yayımlanır ve sayfanın üst kısmındaki "Son Güncelleme" tarihi buna göre yenilenir.',
            s7_title: "7. İletişim",
            s7_intro:
                "Bu gizlilik politikası veya uygulamanın veri uygulamaları hakkında sorularınız için aşağıdaki e-posta adresi üzerinden iletişime geçebilirsiniz:",
            contact_email_label: "Gizlilik İletişim E-Postası",
            copy_btn: "E-Postayı Kopyala",
            copied_btn: "Kopyalandı",
            copy_aria: "E-posta adresini panoya kopyala",
            footer_copy: "© 2026 İyi Ki. Tüm hakları saklıdır.",
            back_to_top: "Yukarı Dön"
        },
        en: {
            page_title: "İyi Ki — Privacy Policy",
            meta_description:
                "Privacy Policy for the İyi Ki birthday reminder app. Your data stays on your device, is never uploaded to remote servers, and is never shared with third parties.",
            skip_to_content: "Skip to content",
            brand_name: "İyi Ki",
            brand_subtitle: "Privacy Policy",
            lang_group_label: "Language selection",
            print_label: "Print",
            print_aria: "Print privacy policy",
            hero_badge: "Privacy-First Design",
            hero_title: "İyi Ki — Privacy Policy",
            hero_lead:
                "İyi Ki is a mobile app designed to help you keep track of birthdays. We respect your privacy: your entries stay on your device and are never transmitted to remote servers.",
            meta_updated_label: "Last Updated:",
            meta_updated_date: "February 11, 2026",
            meta_scope: "Offline & Local Storage",
            card_local_title: "100% On-Device Storage",
            card_local_desc:
                "Names and birth dates you enter are stored solely within your own device's secure local storage.",
            card_noads_title: "No Tracking or Data Sales",
            card_noads_desc:
                "Your personal entries are never sent to remote servers, sold to third parties, or shared for advertising.",
            card_perms_title: "Minimal Permissions",
            card_perms_desc:
                "The app only uses local notifications for birthday reminders and never requests location or camera access.",
            toc_title: "Contents",
            toc_1: "Information We Collect",
            toc_2: "How We Use Information",
            toc_3: "Data Storage & Security",
            toc_4: "Third-Party Sharing",
            toc_5: "Your Rights & Deletion",
            toc_6: "Policy Updates",
            toc_7: "Contact",
            s1_title: "1. Information We Collect",
            s1_intro:
                "The core purpose of the İyi Ki app is tracking birthdays. We process only the following limited data:",
            s1_item_1:
                "<strong>User-Provided Data:</strong> First name, last name, and birth date details that you manually save inside the app.",
            s1_item_2:
                "<strong>Technical Crash Logs:</strong> Anonymous technical error reports generated if the app crashes, used solely to diagnose stability issues.",
            s2_title: "2. How We Use Information",
            s2_intro: "This limited data is used strictly for the following purposes:",
            s2_item_1: "Delivering timely birthday reminders through local notifications on your device.",
            s2_item_2: "Optimizing overall app performance and reliability.",
            s3_title: "3. Data Storage and Security",
            s3_intro: "The İyi Ki app follows Security by Design principles:",
            s3_item_1:
                "<strong>Local Storage:</strong> Saved entries remain exclusively in your device's secure storage area.",
            s3_item_2:
                "<strong>No Cloud Transfer:</strong> Your birthday records are never transmitted to any remote server or cloud service.",
            s3_item_3:
                "<strong>Access Control:</strong> The app does not request unnecessary system permissions such as Location, Camera, or Microphone.",
            s4_title: "4. Third-Party Sharing",
            s4_body:
                "Under no circumstances is your data sold, rented, or shared with third parties for commercial or advertising purposes.",
            s5_title: "5. Your Rights and Data Deletion",
            s5_body:
                "You maintain full control over your data. You can delete individual entries inside the app at any time, or uninstall the app to permanently remove all stored data from your device.",
            s6_title: "6. Changes to This Policy",
            s6_body:
                'We may update this privacy policy when necessary. Any updates will be published on this page with a revised "Last Updated" date at the top.',
            s7_title: "7. Contact",
            s7_intro:
                "If you have any questions regarding this privacy policy or how the app handles data, please contact us via email:",
            contact_email_label: "Privacy Contact Email",
            copy_btn: "Copy Email",
            copied_btn: "Copied",
            copy_aria: "Copy email address to clipboard",
            footer_copy: "© 2026 İyi Ki. All rights reserved.",
            back_to_top: "Back to Top"
        }
    };

    const STORAGE_KEY = "iyiki_lang";
    let currentLang = "tr";
    let copyResetTimer = null;

    function getStoredLanguage() {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            return saved === "en" || saved === "tr" ? saved : null;
        } catch {
            return null;
        }
    }

    function saveLanguage(lang) {
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Ignore storage errors in restricted environments
        }
    }

    function getInitialLanguage() {
        const params = new URLSearchParams(window.location.search);
        const queryLang = params.get("lang");
        if (queryLang === "en" || queryLang === "tr") {
            return queryLang;
        }
        return getStoredLanguage() || "tr";
    }

    function applyLanguage(lang, persist = true) {
        const dict = translations[lang] || translations.tr;
        currentLang = lang === "en" ? "en" : "tr";

        document.documentElement.lang = currentLang;
        document.title = dict.page_title;

        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute("content", dict.meta_description);
        }

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach((el) => {
            const key = el.getAttribute("data-i18n-html");
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
            const key = el.getAttribute("data-i18n-aria");
            if (dict[key] !== undefined) {
                el.setAttribute("aria-label", dict[key]);
            }
        });

        document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
            const isActive = btn.getAttribute("data-lang") === currentLang;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        if (persist) {
            saveLanguage(currentLang);
        }
    }

    function setupLanguageToggle() {
        document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const targetLang = btn.getAttribute("data-lang");
                if (targetLang && targetLang !== currentLang) {
                    applyLanguage(targetLang, true);
                }
            });
        });
    }

    function setupPrintButton() {
        const printBtn = document.getElementById("print-btn");
        if (printBtn) {
            printBtn.addEventListener("click", () => {
                window.print();
            });
        }
    }

    function fallbackCopy(text) {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        let copied = false;
        try {
            copied = document.execCommand("copy");
        } catch {
            copied = false;
        }
        document.body.removeChild(textarea);
        return copied;
    }

    function setupCopyEmail() {
        const copyBtn = document.getElementById("copy-email-btn");
        const emailLink = document.getElementById("contact-email-link");
        if (!copyBtn || !emailLink) {
            return;
        }

        const labelSpan = copyBtn.querySelector(".copy-btn-text");

        copyBtn.addEventListener("click", async () => {
            const email = emailLink.textContent.trim();
            let success = false;

            if (navigator.clipboard && window.isSecureContext) {
                try {
                    await navigator.clipboard.writeText(email);
                    success = true;
                } catch {
                    success = fallbackCopy(email);
                }
            } else {
                success = fallbackCopy(email);
            }

            if (!success) {
                return;
            }

            const dict = translations[currentLang] || translations.tr;
            copyBtn.classList.add("is-copied");
            if (labelSpan) {
                labelSpan.textContent = dict.copied_btn;
            }

            if (copyResetTimer) {
                window.clearTimeout(copyResetTimer);
            }
            copyResetTimer = window.setTimeout(() => {
                const activeDict = translations[currentLang] || translations.tr;
                copyBtn.classList.remove("is-copied");
                if (labelSpan) {
                    labelSpan.textContent = activeDict.copy_btn;
                }
            }, 2000);
        });
    }

    function setupScrollSpy() {
        const tocLinks = Array.from(document.querySelectorAll(".toc-link"));
        const sections = Array.from(document.querySelectorAll(".policy-section[id]"));
        if (!tocLinks.length || !sections.length) {
            return;
        }

        const setActiveLink = (id) => {
            tocLinks.forEach((link) => {
                const matches = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("is-active", matches);
            });
        };

        if (!("IntersectionObserver" in window)) {
            setActiveLink(sections[0].id);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

                if (visible.length > 0) {
                    setActiveLink(visible[0].target.id);
                }
            },
            {
                rootMargin: "-90px 0px -65% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => observer.observe(section));
    }

    document.addEventListener("DOMContentLoaded", () => {
        const initialLang = getInitialLanguage();
        applyLanguage(initialLang, false);
        setupLanguageToggle();
        setupPrintButton();
        setupCopyEmail();
        setupScrollSpy();
    });
})();

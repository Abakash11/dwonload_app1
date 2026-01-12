        // Language content data
        const languageContent = {
            en: {
                appTitle: "My Awesome App",
                appDescription: "Experience the ultimate productivity and entertainment app. Join millions of users who have transformed their daily routines with our intuitive interface and powerful features.",
                downloadTitle: "Download Now",
                deviceText: "Device",
                languageText: "Language",
                storeText: "Store Display"
            },
            bn: {
                appTitle: "আমার দারুণ অ্যাপ",
                appDescription: "চূড়ান্ত উৎপাদনশীলতা এবং বিনোদন অ্যাপের অভিজ্ঞতা নিন। আমাদের স্বজ্ঞাত ইন্টারফেস এবং শক্তিশালী বৈশিষ্ট্যগুলি দিয়ে তাদের দৈনন্দিন রুটিন পরিবর্তন করেছেন এমন লক্ষ ব্যবহারকারীর সাথে যোগ দিন।",
                downloadTitle: "এখনই ডাউনলোড করুন",
                deviceText: "ডিভাইস",
                languageText: "ভাষা",
                storeText: "স্টোর প্রদর্শন"
            },
            de: {
                appTitle: "Meine Tolle App",
                appDescription: "Erleben Sie die ultimative Produktivitäts- und Unterhaltungs-App. Schließen Sie sich Millionen von Nutzern an, die ihre täglichen Abläufe mit unserer intuitiven Oberfläche und leistungsstarken Funktionen transformiert haben.",
                downloadTitle: "Jetzt herunterladen",
                deviceText: "Gerät",
                languageText: "Sprache",
                storeText: "Store-Anzeige"
            }
        };
        
        // Store URLs
        const storeUrls = {
            appStore: "https://apps.apple.com/app/id123456789",
            googlePlay: "https://play.google.com/store/apps/details?id=com.example.myapp"
        };
        
        // DOM Elements
        const deviceTypeEl = document.getElementById('device-type');
        const languageTypeEl = document.getElementById('language-type');
        const storeDisplayEl = document.getElementById('store-display');
        const appTitleEl = document.getElementById('app-title');
        const appDescriptionEl = document.getElementById('app-description');
        const downloadTitleEl = document.getElementById('download-title');
        const storeIconsEl = document.getElementById('store-icons');
        const languageButtons = document.querySelectorAll('.language-btn');
        
        // Device detection function
        function detectDevice() {
            const userAgent = navigator.userAgent || navigator.vendor || window.opera;
            
            // iOS detection
            if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
                return 'iOS';
            }
            
            // Android detection
            if (/android/i.test(userAgent)) {
                return 'Android';
            }
            
            // Default to Desktop
            return 'Desktop';
        }
        
        // Language detection function
        function detectLanguage() {
            const browserLang = navigator.language || navigator.userLanguage;
            const primaryLang = browserLang.split('-')[0]; // Get primary language code
            
            // Supported languages: en, bn, de
            const supportedLangs = ['en', 'bn', 'de'];
            
            if (supportedLangs.includes(primaryLang)) {
                return primaryLang;
            }
            
            // Fallback to English if unsupported
            return 'en';
        }
        
        // Update store icons based on device
        function updateStoreIcons(device) {
            // Clear previous icons
            storeIconsEl.innerHTML = '';
            
            // Create appropriate store icons based on device
            if (device === 'iOS') {
                storeIconsEl.innerHTML = `
                    <a href="${storeUrls.appStore}" class="store-icon" target="_blank" id="app-store-link">
                        <i class="fab fa-apple"></i>
                        <span>App Store</span>
                    </a>
                `;
                storeDisplayEl.textContent = 'App Store only (iOS device detected)';
            } 
            else if (device === 'Android') {
                storeIconsEl.innerHTML = `
                    <a href="${storeUrls.googlePlay}" class="store-icon" target="_blank" id="google-play-link">
                        <i class="fab fa-google-play"></i>
                        <span>Google Play</span>
                    </a>
                `;
                storeDisplayEl.textContent = 'Google Play only (Android device detected)';
            }
            else { // Desktop
                storeIconsEl.innerHTML = `
                    <a href="${storeUrls.appStore}" class="store-icon" target="_blank" id="app-store-link">
                        <i class="fab fa-apple"></i>
                        <span>App Store</span>
                    </a>
                    <a href="${storeUrls.googlePlay}" class="store-icon" target="_blank" id="google-play-link">
                        <i class="fab fa-google-play"></i>
                        <span>Google Play</span>
                    </a>
                `;
                storeDisplayEl.textContent = 'Both stores (Desktop device detected)';
            }
        }
        
        // Update content based on language
        function updateContent(lang) {
            const content = languageContent[lang];
            
            // Update text content
            appTitleEl.textContent = content.appTitle;
            appDescriptionEl.textContent = content.appDescription;
            downloadTitleEl.textContent = content.downloadTitle;
            
            // Update detection labels
            document.querySelectorAll('.detection-label')[0].textContent = content.deviceText;
            document.querySelectorAll('.detection-label')[1].textContent = content.languageText;
            document.querySelectorAll('.detection-label')[2].textContent = content.storeText;
            
            // Update language buttons
            languageButtons.forEach(btn => {
                if (btn.dataset.lang === lang) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }
        
        // Get language name for display
        function getLanguageName(langCode) {
            const langNames = {
                'en': 'English',
                'bn': 'Bengali (বাংলা)',
                'de': 'German (Deutsch)'
            };
            return langNames[langCode] || 'English';
        }
        
        // Initialize detection and update UI
        function initializeDetection() {
            // Detect device and language
            const device = detectDevice();
            const language = detectLanguage();
            
            // Update detection info
            deviceTypeEl.textContent = device;
            languageTypeEl.textContent = getLanguageName(language);
            
            // Update store icons based on device
            updateStoreIcons(device);
            
            // Update content based on language
            updateContent(language);
            
            // Log detection results for debugging
            console.log('Device detected:', device);
            console.log('Language detected:', language, navigator.language);
            console.log('User agent:', navigator.userAgent);
        }
        
        // Add event listeners to language buttons
        languageButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const selectedLang = this.dataset.lang;
                updateContent(selectedLang);
                languageTypeEl.textContent = getLanguageName(selectedLang);
            });
        });
        
        // Initialize on page load
        document.addEventListener('DOMContentLoaded', initializeDetection);
        
        // Also update on window resize (to detect if user changes device orientation)
        window.addEventListener('resize', function() {
            // Re-detect device on resize to handle orientation changes
            const device = detectDevice();
            deviceTypeEl.textContent = device;
            updateStoreIcons(device);
        });

// portfolio-data.js — single source of truth for the dynamic parts of the site.
// After editing, run `node tools/prerender.js` so the static HTML (what search
// engines and link previews see) is refreshed. The pages also render this data
// at runtime, so the site stays correct even if that step is skipped.
window.portfolioProfile = {
	name: 'Yusuf İslam Budak',
	displayName: 'Yusuf İslam Budak',
	headline: 'Gömülü Yazılım Mühendisi',
	headlineEn: 'Embedded Software Engineer',
	intro: 'İHA\'lar ve otonom sistemler için gömülü yazılım, sensör füzyonu ve gerçek zamanlı veri işleme üzerine çalışıyorum.',
	introEn: 'I build embedded software, sensor fusion and real-time data processing for UAVs and autonomous systems.',
	bio: 'İstanbul Gedik Üniversitesi Bilgisayar Mühendisliği mezunuyum. Mayıs 2026\'dan beri Arı Drones\'ta Gömülü Yazılım Mühendisi olarak ArduPilot tabanlı veri analiz modülleri ve LiDAR destekli renkli 3D haritalama sistemleri geliştiriyorum. TEKNOFEST 2023 Model Uydu Yarışması\'nda 600\'den fazla takım arasında Türkiye 7.\'si olan ekipte uçuş yazılımına liderlik ettim, TÜBİTAK 2209-A destekli bir projenin yürütücülüğünü yaptım ve Kalman filtresi / sensör füzyonu üzerine iki uluslararası konferansta bildiri sundum.',
	bioEn: 'I am a Computer Engineering graduate of Istanbul Gedik University. Since May 2026 I have been working at Arı Drones as an Embedded Software Engineer, building ArduPilot-based data analysis modules and LiDAR-assisted colour 3D mapping systems. I led flight software in the team that ranked 7th in Turkey among 600+ teams at the TEKNOFEST 2023 Model Satellite Competition, led a TÜBİTAK 2209-A funded research project, and presented papers on Kalman filtering / sensor fusion at two international conferences.',
	avatar: 'images/PP.jpg',
	email: 'yusufxbudak@gmail.com',
	githubUrl: 'https://github.com/YusufIslamBudak',
	linkedinUrl: 'https://www.linkedin.com/in/yusuf-islam-budak/',
	keyFacts: [
		{ value: '7.', label: 'TEKNOFEST 2023 Model Uydu — 600+ takım arasında Türkiye derecesi', labelEn: 'TEKNOFEST 2023 Model Satellite — national rank among 600+ teams' },
		{ value: '%80', label: 'Kalman filtresiyle GPS sensör gürültüsünde azalma', labelEn: 'Reduction in GPS sensor noise with a Kalman filter' },
		{ value: '2', label: 'Uluslararası konferans bildirisi (ETSC\'26, IFS)', labelEn: 'International conference papers (ETSC\'26, IFS)' },
		{ value: '2209-A', label: 'TÜBİTAK destekli araştırma projesi yürütücülüğü', labelEn: 'Principal investigator of a TÜBİTAK-funded project' }
	],
	summaryPoints: [
		{ tr: 'Mayıs 2026\'dan beri Arı Drones\'ta Gömülü Yazılım Mühendisi.', en: 'Embedded Software Engineer at Arı Drones since May 2026.' },
		{ tr: 'ArduPilot, LiDAR tabanlı 3D haritalama ve sensör füzyonu üzerine çalışmalar.', en: 'Work on ArduPilot, LiDAR-based 3D mapping and sensor fusion.' },
		{ tr: 'TEKNOFEST 2023 Model Uydu Türkiye 7.\'liği, TÜBİTAK 2209-A ve iki uluslararası bildiri.', en: 'TEKNOFEST 2023 Model Satellite 7th place, TÜBİTAK 2209-A and two international papers.' }
	],
	skills: [
		'C++', 'C', 'Python', 'C#', 'ArduPilot', 'MAVLink', 'LiDAR', 'SLAM', 'Kalman Filter', 'STM32', 'ESP32', 'Arduino', 'Raspberry Pi', 'Jetson Nano / Orin Nano', 'LoRa', 'Linux / Ubuntu Server', 'Docker', 'Git / GitLab', 'SQL', 'Flutter', 'ASP.NET Core', 'JavaScript'
	],
	certificates: [
		{
			title: 'CCNA: Ağlara Giriş',
			titleEn: 'CCNA: Introduction to Networks',
			issuer: 'Cisco Networking Academy',
			date: '01.05.2025',
			description: 'Ağ temelleri, IP adresleme, Ethernet ve temel ağ cihazı yapılandırması.',
			descriptionEn: 'Networking fundamentals, IP addressing, Ethernet and basic network device configuration.',
			logo: 'images/cisco.svg',
			urlTr: '',
			urlEn: ''
		},
		{
			title: 'CCNA: Anahtarlama, Yönlendirme ve Kablosuz Haberleşme Temelleri',
			titleEn: 'CCNA: Switching, Routing, and Wireless Essentials',
			issuer: 'Cisco Networking Academy',
			date: '01.05.2025',
			description: 'VLAN, statik yönlendirme, DHCP, WLAN ve anahtarlama güvenliği.',
			descriptionEn: 'VLANs, static routing, DHCP, WLANs and switch security.',
			logo: 'images/cisco.svg',
			urlTr: '',
			urlEn: ''
		},
		{
			title: 'CCNA: Kurumsal Ağ, Güvenlik ve Otomasyon',
			titleEn: 'CCNA: Enterprise Networking, Security, and Automation',
			issuer: 'Cisco Networking Academy',
			date: '01.05.2025',
			description: 'OSPF, ACL, NAT, VPN, ağ güvenliği ve ağ otomasyonu temelleri.',
			descriptionEn: 'OSPF, ACLs, NAT, VPNs, network security and network automation fundamentals.',
			logo: 'images/cisco.svg',
			urlTr: '',
			urlEn: ''
		},
		{
			title: 'ETSC\'26 Uluslararası Enerji Dönüşümü ve Sürdürülebilirlik Konferansı — Sözlü Sunum Belgesi',
			titleEn: 'ETSC\'26 International Energy Transition and Sustainability Conference — Oral Presentation Certificate',
			issuer: 'ETSC\'26 / İstanbul Gedik Üniversitesi',
			issuerEn: 'ETSC\'26 / Istanbul Gedik University',
			date: '7–9.01.2026',
			description: '"Machine Learning-Based Smart Agriculture System" başlıklı sözlü sunum için katılım ve katkı belgesi.',
			descriptionEn: 'Certificate of participation for the oral presentation titled "Machine Learning-Based Smart Agriculture System".',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Katılım Belgesi - etsc26.pdf',
			urlEn: ''
		},
		{
			title: 'Teşekkür Belgesi — TÜBİTAK 2209-A GPS Veri Stabilizasyonu Projesi',
			titleEn: 'Appreciation Certificate — TÜBİTAK 2209-A GPS Data Stabilization Project',
			issuer: 'İstanbul Gedik Üniversitesi Mühendislik Fakültesi',
			issuerEn: 'Istanbul Gedik University Faculty of Engineering',
			date: '25.10.2023',
			description: '2023/2 döneminde TÜBİTAK 2209-A programı kapsamında desteklenmeye hak kazanan "Yüksek Basınç ve İrtifada GPS Veri Stabilizasyonu" projesi için Rektörlük teşekkür belgesi.',
			descriptionEn: 'University appreciation certificate for the project "GPS Data Stabilization at High Pressure and Altitude", which was awarded TÜBİTAK 2209-A funding in the 2023/2 term.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Teşekkür belgesi -Yüksek Basınç ve İrtifada GPS Veri Stabilizasyonu.pdf',
			urlEn: ''
		},
		{
			title: 'Teşekkür Belgesi — Uydu Takımı (Team Nameless)',
			titleEn: 'Appreciation Certificate — Satellite Team (Team Nameless)',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '15.05.2023',
			description: '2022–2023 eğitim-öğretim yılında Üniversite Uydu Takımı\'ndaki gönüllü çalışmalar için Rektörlük teşekkür belgesi.',
			descriptionEn: 'University appreciation certificate for volunteer work in the University Satellite Team during the 2022–2023 academic year.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Teşekkür belgesi -team nameless.pdf',
			urlEn: ''
		},
		{
			title: 'Teşekkür Belgesi — Gedik Robotics Team (Su Altı Takımı)',
			titleEn: 'Appreciation Certificate — Gedik Robotics Team (Underwater Team)',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '10.04.2025',
			description: '2022–2023 eğitim-öğretim yılında Gedik Robotics Team Su Altı Takımı\'ndaki gönüllü çalışmalar için Rektörlük teşekkür belgesi.',
			descriptionEn: 'University appreciation certificate for volunteer work in the Gedik Robotics Team underwater team during the 2022–2023 academic year.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Teşekkür belgesi -Gedik Robotics.pdf',
			urlEn: ''
		},
		{
			title: 'Bilgi Güvenliği Sorumlusu Eğitimi',
			titleEn: 'Information Security Officer Training',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '19.09.2024',
			description: '60 saatlik eğitim: ISO 27001, KVKK, stratejik planlama ve toplam kalite yönetimi.',
			descriptionEn: '60-hour training: ISO 27001, GDPR/KVKK, strategic planning and total quality management.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Bilgi Güvenliği Sorumlusu Eğitimi.pdf',
			urlEn: 'Sertifikalar/Information Security Officer Training.pdf'
		},
		{
			title: 'ISO 27001 Bilgi Güvenliği Yönetim Sistemi Eğitimi',
			titleEn: 'ISO 27001 Information Security Management System Training',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '10.09.2024',
			description: '10 saatlik eğitim: ISO 27001 standardına göre bilgi güvenliği süreçlerinin yönetimi ve uygulanması.',
			descriptionEn: '10-hour training on managing and implementing information security processes under ISO 27001.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/ISO 27001 Bilgi Güvenliği Yönetim Sistemi Eğitimi.pdf',
			urlEn: 'Sertifikalar/ISO 27001 Information Security Management System Training.pdf'
		},
		{
			title: 'Python ile Veri Bilimi ve Makine Öğrenmesi Eğitimi',
			titleEn: 'Data Science and Machine Learning Training with Python',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '20.09.2024',
			description: '60 saatlik eğitim: Python programlama, veri yapıları ve makine öğrenmesi algoritmaları.',
			descriptionEn: '60-hour training: Python programming, data structures and machine learning algorithms.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Python ile Veri Bilimi ve Makine Öğrenmesi Eğitimi.pdf',
			urlEn: 'Sertifikalar/Data Science and Machine Learning Training with Python.pdf'
		},
		{
			title: 'TS EN ISO 9001:2015 Eğitimi',
			titleEn: 'TS EN ISO 9001:2015 Training',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '30.05.2023',
			description: '6 saatlik uygulamalı ISO 9001:2015 Kalite Yönetim Sistemi eğitimi katılım belgesi.',
			descriptionEn: 'Attendance certificate for a 6-hour hands-on ISO 9001:2015 Quality Management System training.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/TS EN ISO 90012015 EĞİTİMİ.pdf',
			urlEn: ''
		},
		{
			title: 'B2 Seviye İngilizce Eğitimi',
			titleEn: 'B2 Level English Training',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '20.09.2024',
			description: '42 saatlik eğitim: B2 seviyesinde İngilizce dil bilgisi, okuma ve iletişim becerileri.',
			descriptionEn: '42-hour training: B2-level English grammar, reading and communication skills.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/B2 Seviye İngilizce Eğitimi.pdf',
			urlEn: 'Sertifikalar/B2 Level English Training.pdf'
		},
		{
			title: 'Liderlik ve Takım Çalışması Eğitimi',
			titleEn: 'Leadership and Teamwork Training',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '20.09.2024',
			description: '97 saatlik eğitim: grup sinerjisi, takım kurma aşamaları ve motivasyon.',
			descriptionEn: '97-hour training: group synergy, team-building stages and motivation.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Liderlik ve Takım Çalışması Eğitimi.pdf',
			urlEn: ''
		},
		{
			title: 'Toplantı Yönetimi ve Toplantılarda Sunum Eğitimi',
			titleEn: 'Meeting Management and Presentation Training',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '20.09.2024',
			description: '90 saatlik eğitim: kurum içi ve dışı toplantı dinamikleri, planlama, roller ve sunum teknikleri.',
			descriptionEn: '90-hour training: internal and external meeting dynamics, planning, roles and presentation techniques.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Toplantı Yönetimi ve Toplantılarda Sunum Eğitimi.pdf',
			urlEn: ''
		},
		{
			title: 'İletişim Teknikleri Eğitimi',
			titleEn: 'Communication Techniques Training',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '20.09.2024',
			description: '96 saatlik eğitim: kişilerarası, örgütsel, kitle ve uluslararası iletişim.',
			descriptionEn: '96-hour training: interpersonal, organisational, mass and international communication.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/İletişim Teknikleri Eğitim.pdf',
			urlEn: ''
		},
		{
			title: 'Beden Dili Eğitimi',
			titleEn: 'Body Language Training',
			issuer: 'İstanbul Gedik Üniversitesi',
			issuerEn: 'Istanbul Gedik University',
			date: '20.09.2024',
			description: 'Sürekli Eğitim Uygulama ve Araştırma Merkezi\'nin 45 saatlik iletişim ve beden dili programı.',
			descriptionEn: 'A 45-hour communication and body language programme by the Continuing Education Centre.',
			logo: 'Logolar/Gedik.png',
			urlTr: 'Sertifikalar/Beden Dili Eğitimi.pdf',
			urlEn: ''
		}
	],
	careerHistory: [
		{
			company: 'Arı Drones',
			logo: 'Logolar/arı drones.jpg',
			emoji: '🚁',
			role: 'Gömülü Yazılım Mühendisi', roleEn: 'Embedded Software Engineer',
			date: 'Mayıs 2026 - Günümüz', dateEn: 'May 2026 - Present',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'İnsansız hava araçları için gömülü yazılım, sensör entegrasyonu ve otonom uçuş bileşenleri üzerinde çalışıyorum.',
			descriptionEn: 'I work on embedded software, sensor integration and autonomous flight components for unmanned aerial vehicles.',
			highlights: [
				{ tr: 'ArduPilot ve yardımcı yazılımlarını kullanarak İHA\'ların yerel gereksinimlerine yönelik özel veri analiz modülleri geliştirdim; donanım-yazılım entegrasyonunu yöneterek sistem kararlılığını ve uçuş performansını iyileştirdim.', en: 'Built custom data-analysis modules for UAVs on top of ArduPilot and its tooling; led hardware-software integration to improve system stability and flight performance.' },
				{ tr: 'LiDAR ve görüntü işlemeyi birleştiren uçtan uca renkli 3D haritalama platformunu sıfırdan geliştirdim: el tipi tarama cihazının donanım ve gömülü yazılım katmanları ile verilerin gerçek zamanlı görselleştirildiği alıcı arayüz yazılımı.', en: 'Developed an end-to-end colour 3D mapping platform combining LiDAR and image processing from scratch: the hardware and firmware of a handheld scanner plus a receiver application that visualises the data in real time.' }
			]
		},
		{
			company: 'Arı Drones',
			logo: 'Logolar/arı drones.jpg',
			emoji: '🛠️',
			role: 'Yazılım ve IoT Stajyeri', roleEn: 'Software and IoT Intern',
			date: 'Mayıs 2025 - Mayıs 2026', dateEn: 'May 2025 - May 2026',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Otonom drone yazılımı ve sensör verisi işleme üzerine çalıştım; aynı zamanda bir startup\'ın IT altyapısının kurulmasında aktif rol aldım.',
			descriptionEn: 'Worked on autonomous drone software and sensor data processing, while also playing an active role in setting up a start-up\'s IT infrastructure.',
			highlights: [
				{ tr: 'C# ve C++ ile uçuş verilerini analiz eden modüller geliştirdim; test ve proje planlama süreçlerinde mühendislik ekibiyle çalıştım.', en: 'Developed flight-data analysis modules in C# and C++ and worked with the engineering team on testing and project planning.' },
				{ tr: 'Şirket sunucularını (Ubuntu Server), self-hosted GitLab\'ı, uzak veritabanını, domain ve Cloudflare yönetimini kurdum; kurumsal web sitesinin geliştirilmesinde yer aldım.', en: 'Set up the company servers (Ubuntu Server), a self-hosted GitLab, a remote database, domain and Cloudflare management, and contributed to the corporate website.' },
				{ tr: 'IDEF 2025 Uluslararası Savunma Sanayii Fuarı\'nda Arı Drones standında görev aldım.', en: 'Represented Arı Drones at its booth at the IDEF 2025 International Defence Industry Fair.' }
			],
			images: [
				{ src: 'Resimler/Arı Drones/16.jpeg', caption: 'IDEF 2025 Savunma Fuarı — Arı Drones standında ekibimizle birlikte.', captionEn: 'IDEF 2025 Defence Fair — With our team at the Arı Drones booth.' }
			]
		},
		{
			type: 'education',
			company: 'İstanbul Gedik Üniversitesi', companyEn: 'Istanbul Gedik University',
			logo: 'Logolar/Gedik.png',
			emoji: '🎓',
			role: 'Bilgisayar Mühendisliği (Lisans)', roleEn: 'B.Sc. Computer Engineering',
			date: 'Eylül 2022 - Mayıs 2026', dateEn: 'Sep 2022 - May 2026',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Bitirme projesi: Makine Öğrenmesi Tabanlı Akıllı Tarım (Sera) Sistemi — ETSC\'26\'da sözlü bildiri olarak sunuldu.',
			descriptionEn: 'Graduation project: Machine Learning-Based Smart Agriculture (Greenhouse) System — presented orally at ETSC\'26.',
			highlights: [
				{ tr: 'TÜBİTAK 2209-A destekli "Yüksek Basınç ve İrtifada GPS Veri Stabilizasyonu" projesinin yürütücüsü.', en: 'Principal investigator of the TÜBİTAK 2209-A funded project "GPS Data Stabilization at High Pressure and Altitude".' },
				{ tr: 'TEKNOFEST takımları, YÖKAK öğrenci temsilciliği ve Bilişim Teknolojileri Kulübü başkanlığı.', en: 'TEKNOFEST teams, YÖKAK student representative and president of the Information Technologies Club.' }
			]
		},
		{
			company: 'Gedik Robotics Team',
			logo: 'Logolar/Gedik Robotics team.png',
			emoji: '🤖',
			role: 'Takım Kaptanı (2025) → Mentor (2026)', roleEn: 'Team Captain (2025) → Mentor (2026)',
			date: 'Ocak 2025 - Mayıs 2026', dateEn: 'Jan 2025 - May 2026',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'TEKNOFEST İnsansız Kara Aracı (İKA) ve İnsansız Sualtı Aracı (İSA) yarışmaları için proje koordinasyonu, sistem tasarımı ve ekip yönetimi.',
			descriptionEn: 'Project coordination, system design and team management for the TEKNOFEST Unmanned Ground Vehicle (UGV) and Unmanned Underwater Vehicle competitions.',
			highlights: [
				{ tr: '2025 sezonunda takım kaptanı olarak mekanik, elektronik ve yazılım alt ekiplerini koordine ettim; bütçe ve görev dağılımını yönettim — takım çeyrek finale yükseldi.', en: 'As team captain in the 2025 season, coordinated the mechanical, electronics and software sub-teams and managed budget and task allocation — the team reached the quarter-finals.' },
				{ tr: '2026 sezonunda mentor olarak ekibe teknik ve organizasyonel destek verdim — takım yeniden çeyrek finale yükseldi.', en: 'As mentor in the 2026 season, gave the team technical and organisational support — the team again reached the quarter-finals.' },
				{ tr: 'Takımla ilk bağım 2022–2023 eğitim yılında Su Altı Takımı üyeliğiyle başladı (Rektörlük teşekkür belgesi).', en: 'First joined the team as a member of the underwater team in the 2022–2023 academic year (university appreciation certificate).' }
			],
			images: [
				{ src: 'Resimler/GEDİK ROBOTİCS TEAM/8.jpeg', caption: 'İnsansız Kara Aracı ekibiyle 2025 toplantı anı.', captionEn: 'Meeting with the Unmanned Ground Vehicle team in 2025.' },
				{ src: 'Resimler/GEDİK ROBOTİCS TEAM/9.jpeg', caption: 'Takım çalışması öncesi stand-up toplantısı.', captionEn: 'Stand-up meeting before a team work session.' },
				{ src: 'Resimler/GEDİK ROBOTİCS TEAM/13.jpeg', caption: '2026 sezonu için ilk rapor ve şartnameyi incelerken çekilen ekip görseli.', captionEn: 'Team reviewing the first report and specifications for the 2026 season.' }
			]
		},
		{
			company: 'TeamNameless (Nova)',
			logo: 'Logolar/TeamNameless.jpg',
			emoji: '🚀',
			role: 'Uçuş Yazılımı Geliştiricisi – Alt Ekip Kaptanı', roleEn: 'Flight Software Developer – Sub-Team Captain',
			date: 'Eylül 2022 - Ekim 2024', dateEn: 'Sep 2022 - Oct 2024',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Model uydu takımında uçuş kontrol, sensör veri işleme ve IoT telemetri yazılımları geliştirdim; 2024\'te uçuş yazılımı ve elektronik alt sistem kaptanlığını üstlendim.',
			descriptionEn: 'Developed flight control, sensor data processing and IoT telemetry software for the model satellite team; became captain of the flight software and electronics sub-system in 2024.',
			highlights: [
				{ tr: 'TEKNOFEST 2023 Model Uydu Yarışması\'nda 600\'den fazla takım arasında Türkiye 7.\'liği.', en: '7th place in Turkey among 600+ teams at the TEKNOFEST 2023 Model Satellite Competition.' },
				{ tr: 'TÜRKSAT Model Uydu Yarışması ve NASA destekli CanSat Competition süreçlerinde yazılım mimarisi çalışmaları.', en: 'Software architecture work for the TÜRKSAT Model Satellite Competition and the NASA-backed CanSat Competition.' },
				{ tr: 'Yeni ekip üyelerine eğitim vererek yarışma süreçlerini yönettim.', en: 'Trained new team members and managed competition processes.' }
			],
			images: [
				{ src: 'Resimler/Team Nameless/1.jpeg', caption: 'SolarİST Fuarı — İstanbul Elektrik Teknisyenleri Odasında model uydumuzu tanıtırken.', captionEn: 'SolarİST Fair — Presenting our model satellite at the Istanbul Chamber of Electrical Technicians.' },
				{ src: 'Resimler/Team Nameless/2.jpeg', caption: 'SolarİST Fuarında İstanbul Elektrik Teknisyenleri Odası Başkanı ile sohbet anı.', captionEn: 'Chatting with the President of the Istanbul Chamber of Electrical Technicians at the SolarİST Fair.' },
				{ src: 'Resimler/Team Nameless/4.jpeg', caption: 'TEKNOFEST 2024 — Selçuk Bayraktar ile birlikte çekindiğimiz bir kare.', captionEn: 'TEKNOFEST 2024 — A photo with Selçuk Bayraktar.' }
			]
		},
		{
			company: 'İstanbul Gedik Üniversitesi - TÖMER', companyEn: 'Istanbul Gedik University - TÖMER',
			logo: 'Logolar/Gedik.png',
			emoji: '🎓',
			role: 'Türkçe Öğretimi Uygulama ve Araştırma Merkezi Görevlisi', roleEn: 'Turkish Language Teaching Centre Staff',
			date: 'Mayıs 2024 - Şubat 2025', dateEn: 'May 2024 - Feb 2025',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Üniversitenin Türkçe Öğretimi Uygulama ve Araştırma Merkezi\'nde idari ve teknik süreçlere destek verdim.',
			descriptionEn: 'Supported administrative and technical processes at the university\'s Turkish Language Teaching Application and Research Centre.'
		},
		{
			company: 'Yükseköğretim Kalite Kurulu (YÖKAK)', companyEn: 'Higher Education Quality Council (YÖKAK)',
			logo: 'Logolar/gedik mühendislik.jpg',
			emoji: '🏅',
			role: 'Mühendislik Fakültesi Öğrenci Temsilcisi', roleEn: 'Faculty of Engineering Student Representative',
			date: 'Haziran 2023 - Mayıs 2026', dateEn: 'Jun 2023 - May 2026',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Mühendislik Fakültesi\'nin kalite ve akreditasyon çalışmalarında öğrenci temsilcisi olarak görev aldım.',
			descriptionEn: 'Served as the student representative in the Faculty of Engineering\'s quality and accreditation work.',
			highlights: [
				{ tr: 'Fakültenin denetim süreçlerine hazırlanmasına ve yönetim/takip süreçlerine katkı sağladım.', en: 'Helped prepare the faculty for audits and contributed to management and follow-up processes.' },
				{ tr: 'Kalite denetimlerine öğrenci temsilcisi olarak katıldım.', en: 'Took part in quality audits as the student representative.' }
			]
		},
		{
			company: 'Bilişim Teknolojileri Kulübü', companyEn: 'Information Technologies Club',
			logo: 'Logolar/Gedik btk logo.png',
			emoji: '💻',
			role: 'Yönetim Kurulu Başkanı', roleEn: 'President of the Board',
			date: 'Şubat 2023 - Mayıs 2026', dateEn: 'Feb 2023 - May 2026',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Teknolojiyle ilgilenen öğrencileri sektörle buluşturan etkinlikler, teknik geziler ve sertifika programları düzenledim.',
			descriptionEn: 'Organised events, technical trips and certification programmes that connect tech-minded students with industry.',
			highlights: [
				{ tr: 'Firmalarla iletişim kurarak öğrencilerin çeşitli sertifikalar almasına aracılık ettim.', en: 'Worked with companies to give students access to certification programmes.' },
				{ tr: 'Düzenlediğimiz etkinliklerle kulübün görünürlüğünü ve etkisini artırdım.', en: 'Grew the club\'s visibility and impact through the events we organised.' }
			],
			images: [
				{ src: 'Resimler/GEDİK BTK/7.jpeg', caption: 'İstanbul Kültür Üniversitesi\'ndeki Golang konferansında KOMMUNITY ekibi ile birlikte.', captionEn: 'With the KOMMUNITY team at the Golang conference at Istanbul Kültür University.' }
			]
		},
		{
			company: 'McDonald\'s',
			logo: 'Logolar/MC donalds logo.png',
			emoji: '🍔',
			role: 'Ekip Üyesi → Ekip Lideri → Bölüm Müdürü', roleEn: 'Crew Member → Crew Leader → Department Manager',
			date: 'Haziran 2022 - Ocak 2024', dateEn: 'Jun 2022 - Jan 2024',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Operasyonun temel görevlerinden başlayarak ekip liderliği ve bölüm müdürlüğüne yükseldim.',
			descriptionEn: 'Rose from core operational duties to crew leader and department manager.',
			highlights: [
				{ tr: 'Ekip Lideri olarak ekibe prosedür eğitimleri verdim ve operasyon kontrollerini yürüttüm.', en: 'As crew leader, trained the team on procedures and ran operational checks.' },
				{ tr: 'Bölüm Müdürü olarak (Temmuz 2023 – Ocak 2024) operasyonun sağlığı için gerekli kararları aldım ve vardiya ekiplerini yönettim.', en: 'As department manager (Jul 2023 – Jan 2024), made operational decisions and managed shift teams.' }
			]
		},
		{
			type: 'education',
			company: 'Sancaktepe Okyanus Koleji', companyEn: 'Sancaktepe Okyanus College',
			emoji: '🏫',
			role: 'Lise (Sayısal)', roleEn: 'High School (Science & Mathematics)',
			date: 'Eylül 2018 - Haziran 2021', dateEn: 'Sep 2018 - Jun 2021',
			location: 'İstanbul, Türkiye', locationEn: 'Istanbul, Turkey',
			description: 'Sayısal alanda lise eğitimi.',
			descriptionEn: 'High school education with a science and mathematics focus.'
		}
	],
	articles: [
		{
			title: 'Machine Learning-Based Smart Agriculture System',
			publisher: 'ETSC\'26 — 1st International Energy Transition and Sustainability Conference',
			date: '7–9 Ocak 2026', dateEn: '7–9 January 2026',
			description: 'Bitirme projemiz olan Akıllı Sera Sistemi üzerine sözlü sunum: LoRa haberleşmeli Arduino sensör düğümlerinden gelen veriler Kalman filtresiyle temizlenip karar ağacı modeliyle sulama, havalandırma ve aydınlatma kararlarına dönüştürülüyor.',
			descriptionEn: 'Oral presentation on our graduation project, the Smart Greenhouse System: data from LoRa-connected Arduino sensor nodes is cleaned with a Kalman filter and turned into irrigation, ventilation and lighting decisions by a decision-tree model.',
			url: 'projeler.html#akilli-sera',
			images: [
				{ src: 'Resimler/Bitirme Tezi/12.jpeg', caption: 'Akıllı sera sistemimizin prototip elektronik test devresi.', captionEn: 'Prototype electronic test circuit of our smart greenhouse system.' },
				{ src: 'Resimler/Bitirme Tezi/14.jpeg', caption: 'Mini sera üzerinde test ve kontrol devresi entegrasyonu.', captionEn: 'Test and control circuit integration on the mini greenhouse.' },
				{ src: 'Resimler/Bitirme Tezi/15.jpeg', caption: 'Akıllı sera için mini sunucu olarak yapılandırdığımız Jetson Nano.', captionEn: 'Jetson Nano configured as a mini server for the smart greenhouse.' }
			]
		},
		{
			title: 'GPS Data Synchronisation Using Kalman Filter',
			publisher: '10th International IFS and Contemporary Mathematics and Engineering Conference',
			date: '2024',
			description: 'Düşük maliyetli GPS modüllerinin gürültülü konum verisini Kalman filtresiyle stabilize eden çalışma; sensör gürültüsü yaklaşık %80 oranında bastırıldı.',
			descriptionEn: 'A study that stabilises noisy position data from low-cost GPS modules with a Kalman filter; sensor noise was suppressed by about 80%.',
			url: 'projeler.html#gps-kalman',
			paperUrl: 'https://www.researchgate.net/profile/Zafer-Oeztuerk-2/publication/384551048_A_Dynamic_Approach_to_the_Fractional_Order_Prey-Predator_Population_Model/links/66fcf391869f1104c6c348a8/A-Dynamic-Approach-to-the-Fractional-Order-Prey-Predator-Population-Model.pdf#page=140',
			paperLabel: 'Bildiri Kitabı (s. 140)',
			paperLabelEn: 'Proceedings Book (p. 140)'
		},
		{
			title: 'Yüksek Basınç ve İrtifada GPS Veri Stabilizasyonu',
			titleEn: 'GPS Data Stabilization at High Pressure and Altitude',
			publisher: 'TÜBİTAK 2209-A — Proje Yürütücüsü',
			publisherEn: 'TÜBİTAK 2209-A — Principal Investigator',
			date: '2023/2 dönemi', dateEn: '2023/2 term',
			description: 'İHA, model uydu ve roket uygulamaları için GPS verisini rüzgâr, nem ve basınç verileriyle birleştiren özel bir Kalman filtresi geliştirilen, TÜBİTAK desteğiyle yürütülüp başarıyla teslim edilen proje.',
			descriptionEn: 'A TÜBİTAK-funded, successfully delivered project that developed a custom Kalman filter fusing GPS data with wind, humidity and pressure readings for UAV, model satellite and rocket applications.',
			url: 'projeler.html#gps-tubitak',
			images: [
				{ src: 'Resimler/Gps İle Veri stabilizasyonu/5.jpeg', caption: 'TÜBİTAK 2209-A desteği için Rektörlükten aldığımız teşekkür belgesi.', captionEn: 'Appreciation certificate from the university for receiving TÜBİTAK 2209-A funding.' }
			]
		}
	],
	currentFocus: [
		{ tr: 'Programlama: C++, C, Python, C# (.NET)', en: 'Programming: C++, C, Python, C# (.NET)' },
		{ tr: 'Otonom Sistemler: ArduPilot, MAVLink, LiDAR ile 3D haritalama', en: 'Autonomy: ArduPilot, MAVLink, LiDAR 3D mapping' },
		{ tr: 'Gömülü AI: NVIDIA Jetson Nano / Orin Nano, Edge AI', en: 'Embedded AI: NVIDIA Jetson Nano / Orin Nano, Edge AI' },
		{ tr: 'Gömülü Platformlar: STM32, ESP32, Raspberry Pi, Arduino, Gömülü Linux', en: 'Embedded Platforms: STM32, ESP32, Raspberry Pi, Arduino, Embedded Linux' },
		{ tr: 'Haberleşme: I2C, SPI, UART, LoRa, telemetri', en: 'Communication: I2C, SPI, UART, LoRa, telemetry' },
		{ tr: 'Sinyal İşleme: Sensör füzyonu, Kalman filtresi, PID', en: 'Signal Processing: Sensor fusion, Kalman filter, PID' },
		{ tr: 'Altyapı: Git / GitLab, Docker, Ubuntu Server, Cloudflare', en: 'Infrastructure: Git / GitLab, Docker, Ubuntu Server, Cloudflare' },
		{ tr: 'Diller: Türkçe (ana dil), İngilizce (B2)', en: 'Languages: Turkish (native), English (B2)' }
	],
	contactText: 'İş fırsatları, iş birlikleri veya teknik görüşmeler için e-posta ya da LinkedIn üzerinden ulaşabilirsiniz.',
	contactTextEn: 'For job opportunities, collaborations or technical discussions, reach me by e-mail or LinkedIn.',
	references: [
		{
			name: 'Adil Evren Günay',
			title: 'CTO - ARI Drones Teknoloji LTD. ŞTİ.',
			titleEn: 'CTO, ARI Drones Technology Ltd. Co.',
			url: 'https://www.linkedin.com/in/aegunay/',
			category: 'industry',
			categoryTr: 'Sektörel Referans',
			categoryEn: 'Industry Reference',
			icon: 'fas fa-helicopter'
		},
		{
			name: 'Doğuhan Hazar Cengiz',
			title: 'Co-Founder - ARI Drones Teknoloji LTD. ŞTİ. / Founder - DNA Marin',
			titleEn: 'Co-Founder, ARI Drones Technology Ltd. Co. & Founder, DNA Marin',
			url: 'https://www.linkedin.com/in/dhcengiz/',
			category: 'industry',
			categoryTr: 'Sektörel Referans',
			categoryEn: 'Industry Reference',
			icon: 'fas fa-ship'
		},
		{
			name: 'Dr. Aytaç Uğur Yerden',
			title: 'İstanbul Gedik Üniversitesi Yapay Zeka Mühendisliği A.B.D. Başkanı — Bitirme Projesi Danışmanı',
			titleEn: 'Head of Artificial Intelligence Engineering Department, Istanbul Gedik University — Graduation Project Advisor',
			url: 'https://www.linkedin.com/in/aytaç-uğur-yerden/',
			category: 'academic',
			categoryTr: 'Akademik Referans',
			categoryEn: 'Academic Reference',
			icon: 'fas fa-university'
		},
		{
			name: 'Dr. Mücahit Ege',
			title: 'İstanbul Gedik Üniversitesi Yazılım Mühendisliği A.B.D. Başkanı',
			titleEn: 'Head of Software Engineering Department, Istanbul Gedik University',
			url: 'https://www.linkedin.com/in/mücahit-ege-5901aa25/',
			category: 'academic',
			categoryTr: 'Akademik Referans',
			categoryEn: 'Academic Reference',
			icon: 'fas fa-university'
		},
		{
			name: 'Ali Köse',
			title: 'İstanbul Gedik Üniversitesi Yapay Zeka Operatörlüğü Program Başkanı — TÜBİTAK 2209-A Danışmanı',
			titleEn: 'Head of Artificial Intelligence Operations Program, Istanbul Gedik University — TÜBİTAK 2209-A Advisor',
			url: 'https://www.linkedin.com/in/ali-köse-b34809139/',
			category: 'academic',
			categoryTr: 'Akademik Referans',
			categoryEn: 'Academic Reference',
			icon: 'fas fa-university'
		},
		{
			name: 'Faik Mert Birdal',
			title: 'İstanbul Gedik Üniversitesi IT Sorumlusu',
			titleEn: 'IT Administrator, Istanbul Gedik University',
			url: 'https://www.linkedin.com/in/faikmertbirdal/',
			category: 'professional',
			categoryTr: 'Profesyonel Referans',
			categoryEn: 'Professional Reference',
			icon: 'fas fa-laptop-code'
		}
	]
};

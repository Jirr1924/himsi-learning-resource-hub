tailwind.config = {
    theme: {
        extend: {
            // Set Font Utama Seluruh Halaman ke Plus Jakarta Sans
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'sans-serif'],
            },
            // Palet Warna Kustom Primary (Tema Indigo/Kebiruan)
            colors: {
                primary: {
                    50: '#eef2ff',
                    100: '#e0e7ff',
                    500: '#6366f1',
                    600: '#4f46e5',
                    700: '#4338ca',
                    900: '#312e81',
                }
            },
            // Keyframe & Kelas Animasi Marquee Running Text
            animation: {
                'marquee': 'marquee 25s linear infinite',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                }
            }
        }
    }
}

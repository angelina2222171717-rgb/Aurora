# Aurora - NVIDIA proxy feature

Ten branch zawiera prostą aplikację: frontend (public/index.html) do wgrywania obrazów i wpisania krótkiego opisu oraz backend (server.js) działający jako proxy, który przekazuje żądania do zewnętrznego API NVIDIA używając klucza przechowywanego w zmiennych środowiskowych.

Instrukcja uruchomienia lokalnego:
1. Sklonuj repo i przełącz się na branch AURORA.
2. Skopiuj plik .env.example do .env i wypełnij NVIDIA_API_KEY oraz EXTERNAL_API_URL.
3. Zainstaluj zależności: npm install
4. Uruchom serwer: npm start
5. Otwórz w przeglądarce: http://localhost:3000

Uwaga: EXTERNAL_API_URL musisz podmienić zgodnie z dokumentacją NVIDIA — struktura payloadu w server.js to przykład i może wymagać dopasowania.

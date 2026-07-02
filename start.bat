@echo off
REM Jeśli nie ma .env, skopiuj przykład
if not exist .env copy .env.example .env
REM Ustaw testowy endpoint (httpbin) w pliku .env
powershell -Command "(Get-Content .env) -replace 'EXTERNAL_API_URL=.*','EXTERNAL_API_URL=https://httpbin.org/post' | Set-Content .env"
REM Zainstaluj zależności i uruchom serwer
npm install
npm start
pause

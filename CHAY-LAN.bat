@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Chua cai Node.js. Tai ban LTS tai https://nodejs.org roi chay lai. & pause & exit /b)
start "" http://localhost:8080
node server\server.js
pause

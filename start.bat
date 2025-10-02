@echo off
echo Starting FinEdu Application...
echo.

echo Starting Backend Server...
start "Backend" cmd /k "cd server && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Frontend" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:3002
echo Frontend: http://localhost:5173
echo.
echo Open http://localhost:5173 in your browser
pause
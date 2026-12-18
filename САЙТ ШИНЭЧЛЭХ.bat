@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=%PATH%;C:\Program Files\Git\cmd;C:\Program Files\nodejs"
title Сайт шинэчлэх
echo ==================================================
echo    САЙТ ШИНЭЧЛЭХ - bayanchandmani-tehnikch.vercel.app
echo ==================================================
echo.
echo [1/3] files хавтасны жагсаалтыг шинэчилж байна...
node update-files.js
if errorlevel 1 goto :err
echo.
echo [2/3] GitHub руу хадгалж байна...
git remote set-url origin https://ardiinbagsh7-cell@github.com/ardiinbagsh7-cell/4tehnikch-.git
git add -A
git commit -q -m "Сайт шинэчлэв (%date% %time%)" >nul 2>&1
git push
if errorlevel 1 goto :err
echo.
echo [3/3] Сайт руу байршуулж байна. 1-3 минут хүлээнэ үү...
call npx --yes vercel --prod --yes
if errorlevel 1 goto :err
echo.
echo ==================================================
echo    БОЛЛОО!
echo    Одоо сайт дээр админаар нэвтэрч:
echo    Хичээлүүд - "Сайт дээрх файлаас" - Импортлох
echo ==================================================
pause
exit /b 0

:err
echo.
echo ==================================================
echo    АЛДАА ГАРЛАА. Энэ цонхны зургийг Claude-д явуулна уу.
echo ==================================================
pause
exit /b 1

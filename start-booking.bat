@echo off
REM Open Restaurant Booking System in Chrome
REM This batch file properly handles file paths with spaces

cd /d "%~dp0"
start chrome "file:///%CD:~0,1%:|/%CD:~3%/index.html"

REM Alternative method if above doesn't work:
REM start chrome.exe "index.html"

pause

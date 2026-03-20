@echo off
REM Start HTTP Server and Open Booking System
echo Starting Restaurant Booking System...
echo.

REM Get the directory of this script
cd /d "%~dp0"

REM Start PowerShell HTTP server in background
start powershell -WindowStyle Hidden -Command {
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add('http://localhost:8000/')
    $listener.Start()
    Write-Host "Server started on http://localhost:8000"
    
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Default to index.html
        $path = $request.Url.LocalPath
        if ($path -eq '/') { $path = '/index.html' }
        
        # Get file
        $localPath = Join-Path $PSScriptRoot $path.TrimStart('/')
        
        if (Test-Path $localPath) {
            $content = [System.IO.File]::ReadAllBytes($localPath)
            $response.ContentLength64 = $content.Length
            
            # Set content type
            if ($localPath.EndsWith('.html')) { $response.ContentType = 'text/html' }
            elseif ($localPath.EndsWith('.css')) { $response.ContentType = 'text/css' }
            elseif ($localPath.EndsWith('.js')) { $response.ContentType = 'application/javascript' }
            
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            $response.StatusCode = 404
        }
        
        $response.OutputStream.Close()
    }
}

REM Wait a moment for server to start
timeout /t 2 /nobreak

REM Open in Chrome
start chrome "http://localhost:8000"

echo.
echo Booking system is now running at http://localhost:8000
echo Press Ctrl+C to stop the server.
pause

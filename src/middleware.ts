import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>503 Service Unavailable</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: #1a1a1a;
    color: #e0e0e0;
    font-family: 'Courier New', monospace;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 20px;
  }

  .container { max-width: 680px; width: 100%; }

  h1 {
    font-size: 1.1rem;
    color: #ff6b6b;
    margin-bottom: 24px;
    letter-spacing: 0.05em;
  }

  .error-block {
    background: #111;
    border: 1px solid #333;
    border-left: 3px solid #ff6b6b;
    padding: 20px;
    margin-bottom: 16px;
    font-size: 0.82rem;
    line-height: 1.7;
    color: #aaa;
  }

  .error-block strong { color: #e0e0e0; }

  .meta {
    font-size: 0.75rem;
    color: #555;
    margin-top: 24px;
  }

  .meta span { color: #666; }
</style>
</head>
<body>
<div class="container">
  <h1>503 Service Unavailable</h1>

  <div class="error-block">
    <strong>Error:</strong> Service Temporarily Unavailable<br><br>
    <strong>Details:</strong> The server is currently unable to handle this request.<br>
    The service may be undergoing scheduled maintenance or experiencing temporary downtime.<br><br>
    <strong>Request ID:</strong> a3f2c8e1-9d04-4b2e-8c7f-d91e3a5b6c82<br>
    <strong>Timestamp:</strong> ${new Date().toUTCString()}
  </div>

  <div class="meta">
    If this issue persists, please contact the site administrator.<br>
    <span>Error Code: 503 &middot; Service Temporarily Unavailable</span>
  </div>
</div>
</body>
</html>`

  return new NextResponse(html, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Retry-After': '86400',
      'Cache-Control': 'no-store',
    },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}

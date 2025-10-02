param(
  [ValidateSet('dev','preview')]
  [string]$Mode = 'dev',
  [switch]$SkipBackend
)

function Write-Info($msg) { Write-Host "[INFO] $msg" -ForegroundColor Cyan }
function Write-Warn($msg) { Write-Host "[WARN] $msg" -ForegroundColor Yellow }
function Write-Err($msg) { Write-Host "[ERROR] $msg" -ForegroundColor Red }

function Ensure-Command($cmd) {
  $c = Get-Command $cmd -ErrorAction SilentlyContinue
  if (-not $c) { Write-Err "未检测到 $cmd，请先安装。"; exit 1 }
}

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$WebDir = Join-Path $Root 'RE_TopDeck'
$ServerDir = Join-Path $WebDir 'server'

Write-Info "根目录: $Root"
Write-Info "前端目录: $WebDir"
Write-Info "后端目录: $ServerDir"

Ensure-Command node
Ensure-Command npm

Write-Info "安装前端依赖..."
Push-Location $WebDir
npm install
Pop-Location

Write-Info "安装后端依赖..."
Push-Location $ServerDir
npm install
Pop-Location

if ($Mode -eq 'dev') {
  Write-Info "生成静态资源..."
  Push-Location $WebDir
  npm run generate:static
  Pop-Location

  if (-not $SkipBackend) {
    Write-Info "启动后端服务 (http://localhost:3001/)..."
    Start-Process powershell -WorkingDirectory $ServerDir -ArgumentList "-NoExit","-Command","npm start"
  } else {
    Write-Warn "已跳过后端服务启动（--SkipBackend）"
  }

  Write-Info "启动前端开发服务器 (http://localhost:5173/)..."
  Start-Process powershell -WorkingDirectory $WebDir -ArgumentList "-NoExit","-Command","npm run dev"

  Start-Sleep -Seconds 2
  Write-Info "打开浏览器访问 http://localhost:5173/"
  Start-Process "http://localhost:5173/"
}
elseif ($Mode -eq 'preview') {
  Write-Info "生产构建..."
  Push-Location $WebDir
  npm run build
  Pop-Location

  Write-Info "启动生产预览服务器 (http://localhost:4173/)..."
  Start-Process powershell -WorkingDirectory $WebDir -ArgumentList "-NoExit","-Command","npm run preview"

  Start-Sleep -Seconds 2
  Write-Info "打开浏览器访问 http://localhost:4173/"
  Start-Process "http://localhost:4173/"
}

Write-Info "完成。一键启动脚本正在后台运行相关服务。"
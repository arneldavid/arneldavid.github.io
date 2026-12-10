# Generates one small static page per project at projects/<slug>/index.html.
# Each page carries its own title / description / preview image (for LinkedIn and other link previews)
# and then forwards visitors to the case-study modal on the main site.
#
# Run from the repo root after adding or renaming a project in assets/js/site-config.js:
#   powershell -ExecutionPolicy Bypass -File tools/generate-project-pages.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$siteUrl = "https://arneldavid.github.io"
$configPath = Join-Path $root "assets/js/site-config.js"

function Get-Slug([string]$title, [int]$id) {
  $normalized = $title.ToLowerInvariant().Normalize([Text.NormalizationForm]::FormD)
  $stripped = [regex]::Replace($normalized, "\p{M}", "")
  $name = [regex]::Replace($stripped, "[^a-z0-9]+", "-").Trim("-")
  if (-not $name) { $name = "project" }
  return "$name-$id"
}
function Unescape-Js([string]$value) { return $value -replace '\\"', '"' -replace "\\\\", "\" }
function Html([string]$value) { return [Net.WebUtility]::HtmlEncode($value) }

# Collect id / title / summary / thumbnail for each project (first occurrence after each "id:" line).
$projects = @()
$current = $null
foreach ($line in Get-Content -LiteralPath $configPath -Encoding UTF8) {
  if ($line -match '^      id: (\d+),') {
    if ($current) { $projects += $current }
    $current = @{ id = [int]$Matches[1]; title = $null; summary = $null; thumbnail = $null }
  } elseif ($current) {
    if (-not $current.title -and $line -match '^      title: "(.*)",\s*$') { $current.title = Unescape-Js $Matches[1] }
    elseif (-not $current.summary -and $line -match '^      summary: "(.*)",\s*$') { $current.summary = Unescape-Js $Matches[1] }
    elseif (-not $current.thumbnail -and $line -match '^      thumbnail: "(.*)",\s*$') { $current.thumbnail = $Matches[1] }
  }
}
if ($current) { $projects += $current }
if (-not $projects.Count) { throw "No projects found in site-config.js" }

$projectsDir = Join-Path $root "projects"
if (Test-Path $projectsDir) { Remove-Item -LiteralPath $projectsDir -Recurse -Force }

foreach ($p in $projects) {
  $slug = Get-Slug $p.title $p.id
  $pageUrl = "$siteUrl/projects/$slug/"
  $target = "../../#/projects/$slug"
  $title = Html "$($p.title) | Arnel David"
  $desc = $p.summary
  if ($desc.Length -gt 200) { $desc = $desc.Substring(0, 197).TrimEnd() + "..." }
  $desc = Html $desc
  $image = if ($p.thumbnail) { "$siteUrl/" + ($p.thumbnail -replace " ", "%20") } else { "" }
  $imageTags = if ($image) { "`n    <meta property=`"og:image`" content=`"$image`" />`n    <meta name=`"twitter:image`" content=`"$image`" />" } else { "" }
  $card = if ($image) { "summary_large_image" } else { "summary" }

  $html = @"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>$title</title>
    <meta name="description" content="$desc" />
    <link rel="canonical" href="$pageUrl" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Arnel David" />
    <meta property="og:title" content="$title" />
    <meta property="og:description" content="$desc" />
    <meta property="og:url" content="$pageUrl" />$imageTags
    <meta name="twitter:card" content="$card" />
    <meta name="twitter:title" content="$title" />
    <meta name="twitter:description" content="$desc" />
    <meta http-equiv="refresh" content="0; url=$target" />
    <script>location.replace("$target");</script>
  </head>
  <body>
    <p>Opening the case study... <a href="$target">Continue to $(Html $p.title)</a></p>
  </body>
</html>
"@
  $dir = Join-Path $projectsDir $slug
  New-Item -ItemType Directory -Path $dir -Force | Out-Null
  [IO.File]::WriteAllText((Join-Path $dir "index.html"), $html, (New-Object Text.UTF8Encoding($false)))
  Write-Output "projects/$slug/"
}

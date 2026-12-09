<#
.SYNOPSIS
    Minimal TODO.md tracker for BlackStudy Ebooks.

.DESCRIPTION
    add / done / remove / list / summary. UTF-8 without a BOM, no network,
    no external modules. This is a clean-room implementation for this repo;
    it copies no code or text from any unlicensed tracker.

.PARAMETER Command
    add | done | remove | list | summary

.PARAMETER First
    add    -> high | medium | low
    done   -> literal text to match (case-insensitive)
    remove -> literal text to match (case-insensitive)
    list   -> optional: high | medium | low | done

.PARAMETER Second
    add -> the item text

.EXAMPLE
    pwsh -File skills/todo-tracker/scripts/todo.ps1 add high "Wire the E2E job | why: gate | how: Playwright | scope: .github | est: 40 | owner: agent"

.EXAMPLE
    pwsh -File skills/todo-tracker/scripts/todo.ps1 done "Wire the E2E job"
#>
[CmdletBinding()]
param(
    [Parameter(Position = 0)][string]$Command = "",
    [Parameter(Position = 1)][string]$First = "",
    [Parameter(Position = 2)][string]$Second = ""
)

$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }

$script:Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$script:Today = (Get-Date).ToString("yyyy-MM-dd")
$script:Root = (Get-Location).ProviderPath
$script:TodoFile = if ([string]::IsNullOrWhiteSpace($env:TODO_FILE)) {
    Join-Path $script:Root "TODO.md"
} elseif ([System.IO.Path]::IsPathRooted($env:TODO_FILE)) {
    $env:TODO_FILE
} else {
    Join-Path $script:Root $env:TODO_FILE
}

$script:Sections = [ordered]@{
    high   = "High Priority"
    medium = "Medium Priority"
    low    = "Nice to Have"
    done   = "Done"
}

function New-TodoFile {
    if (Test-Path -LiteralPath $script:TodoFile) { return }
    $lines = @(
        "# TODO - BlackStudy Ebooks",
        "",
        "_Last updated: $($script:Today)_",
        "",
        "## High Priority",
        "",
        "## Medium Priority",
        "",
        "## Nice to Have",
        "",
        "## Done",
        ""
    )
    [System.IO.File]::WriteAllLines($script:TodoFile, [string[]]$lines, $script:Utf8NoBom)
}

function Read-Lines {
    New-TodoFile
    return [string[]][System.IO.File]::ReadAllLines($script:TodoFile, [System.Text.Encoding]::UTF8)
}

function Save-Lines([string[]]$Lines) {
    [System.IO.File]::WriteAllLines($script:TodoFile, $Lines, $script:Utf8NoBom)
}

function Update-Stamp([string[]]$Lines) {
    $found = $false
    for ($i = 0; $i -lt $Lines.Count; $i++) {
        if ($Lines[$i] -match '^_Last updated:.*_$') {
            $Lines[$i] = "_Last updated: $($script:Today)_"
            $found = $true
        }
    }
    if (-not $found) {
        $list = [System.Collections.Generic.List[string]]::new()
        $list.AddRange($Lines)
        $list.Insert(1, "_Last updated: $($script:Today)_")
        $Lines = $list.ToArray()
    }
    return $Lines
}

function Find-Header([string[]]$Lines, [string]$Key) {
    $needle = "## " + $script:Sections[$Key]
    for ($i = 0; $i -lt $Lines.Count; $i++) {
        if ($Lines[$i].Trim() -eq $needle) { return $i }
    }
    return -1
}

function Add-Item([string]$Key, [string]$Text) {
    if ([string]::IsNullOrWhiteSpace($Text)) {
        throw "add needs text: todo.ps1 add <high|medium|low> `"text`""
    }
    $lines = [string[]](Read-Lines)
    $list = [System.Collections.Generic.List[string]]::new()
    $list.AddRange($lines)
    $entry = "- [ ] $Text"
    $idx = Find-Header $lines $Key
    if ($idx -lt 0) {
        $done = Find-Header $lines "done"
        if ($done -ge 0) {
            $list.Insert($done, "## $($script:Sections[$Key])")
            $list.Insert($done + 1, "")
            $list.Insert($done + 2, $entry)
        } else {
            $list.Add("## $($script:Sections[$Key])")
            $list.Add("")
            $list.Add($entry)
        }
    } else {
        $list.Insert($idx + 1, $entry)
    }
    Save-Lines (Update-Stamp $list.ToArray())
    Write-Output "added [$Key]: $Text"
}

function Get-ItemText([string]$Line) {
    $text = $Line -replace '^\s*-\s*\[[ xX]\]\s*', ''
    $text = $text -replace '\s*\((added|done):[^)]*\)', ''
    $text = $text -replace '\s*\|.*$', ''
    return $text.Trim()
}

function Find-Open([string[]]$Lines, [string]$Pattern) {
    $hits = [System.Collections.Generic.List[int]]::new()
    for ($i = 0; $i -lt $Lines.Count; $i++) {
        if ($Lines[$i] -match '^\s*-\s*\[ \]') {
            if ($Lines[$i].IndexOf($Pattern, [System.StringComparison]::OrdinalIgnoreCase) -ge 0) {
                $hits.Add($i)
            }
        }
    }
    return $hits.ToArray()
}

function Complete-Item([string]$Pattern) {
    if ([string]::IsNullOrWhiteSpace($Pattern)) {
        throw "done needs a pattern: todo.ps1 done `"text`""
    }
    $lines = [string[]](Read-Lines)
    $hits = @(Find-Open $lines $Pattern)
    if ($hits.Count -eq 0) {
        Write-Output "no open item matches: $Pattern"
        exit 1
    }
    $text = Get-ItemText $lines[$hits[0]]
    $list = [System.Collections.Generic.List[string]]::new()
    $list.AddRange($lines)
    $list.RemoveAt($hits[0])
    $entry = "- [x] $text (done: $($script:Today))"
    $done = Find-Header $list.ToArray() "done"
    $list.Insert($done + 1, $entry)
    Save-Lines (Update-Stamp $list.ToArray())
    Write-Output "done: $text"
}

function Remove-TodoItem([string]$Pattern) {
    if ([string]::IsNullOrWhiteSpace($Pattern)) {
        throw "remove needs a pattern: todo.ps1 remove `"text`""
    }
    $lines = [string[]](Read-Lines)
    $hits = @(Find-Open $lines $Pattern)
    if ($hits.Count -eq 0) {
        Write-Output "no open item matches: $Pattern"
        exit 1
    }
    $list = [System.Collections.Generic.List[string]]::new()
    $list.AddRange($lines)
    for ($i = $hits.Count - 1; $i -ge 0; $i--) { $list.RemoveAt($hits[$i]) }
    Save-Lines (Update-Stamp $list.ToArray())
    Write-Output "removed $($hits.Count) item(s) matching: $Pattern"
}

function Show-Items([string]$Key) {
    $lines = [string[]](Read-Lines)
    if ([string]::IsNullOrWhiteSpace($Key)) {
        Write-Output ($lines -join [Environment]::NewLine)
        return
    }
    if (-not $script:Sections.Contains($Key)) {
        throw "list takes high | medium | low | done"
    }
    $start = Find-Header $lines $Key
    if ($start -lt 0) { Write-Output "(no $Key section)"; return }
    $out = [System.Collections.Generic.List[string]]::new()
    for ($i = $start; $i -lt $lines.Count; $i++) {
        if ($i -gt $start -and $lines[$i] -match '^##\s') { break }
        $out.Add($lines[$i])
    }
    Write-Output ($out -join [Environment]::NewLine)
}

function Show-Summary {
    $lines = [string[]](Read-Lines)
    $counts = @{ high = 0; medium = 0; low = 0 }
    $stale = 0
    $bucket = ""
    $cutoff = (Get-Date).Date.AddDays(-7)
    foreach ($line in $lines) {
        if ($line -match '^##\s+(.+)$') {
            $bucket = ""
            foreach ($key in @("high", "medium", "low")) {
                if ($Matches[1].Trim() -eq $script:Sections[$key]) { $bucket = $key }
            }
            continue
        }
        if ($bucket -and $line -match '^\s*-\s*\[ \]') {
            $counts[$bucket]++
            if ($line -match '\(added: (\d{4}-\d{2}-\d{2})\)') {
                $added = [datetime]::ParseExact($Matches[1], "yyyy-MM-dd", $null)
                if ($added -lt $cutoff) { $stale++ }
            }
        }
    }
    $total = $counts.high + $counts.medium + $counts.low
    Write-Output "TODO: $total open ($($counts.high) high, $($counts.medium) medium, $($counts.low) low)"
    if ($stale -gt 0) { Write-Output "WARN: $stale item(s) older than 7 days" }
}

function Show-Usage {
    Write-Output "Usage: todo.ps1 <command> [args]"
    Write-Output "  add <high|medium|low> `"<text>`""
    Write-Output "  done `"<pattern>`""
    Write-Output "  remove `"<pattern>`""
    Write-Output "  list [high|medium|low|done]"
    Write-Output "  summary"
    Write-Output ""
    Write-Output "File: $($script:TodoFile)"
}

switch ($Command.ToLowerInvariant()) {
    "add" {
        $key = $First.ToLowerInvariant()
        $text = $Second
        if (-not $script:Sections.Contains($key) -or $key -eq "done") {
            $key = "medium"
            $text = ("$First $Second").Trim()
        }
        Add-Item $key $text
    }
    "done" { Complete-Item $First }
    "remove" { Remove-TodoItem $First }
    "list" { Show-Items $First.ToLowerInvariant() }
    "summary" { Show-Summary }
    default { Show-Usage; exit 1 }
}

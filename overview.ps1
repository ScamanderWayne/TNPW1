# TNPW1_overview.ps1

$projectName = "TNPW1"
$outputFileName = "TNPW1_overview.txt"

# Resolve base directory (where this script lives)
$baseDir = $PSScriptRoot
if ([string]::IsNullOrEmpty($baseDir)) {
    $baseDir = (Get-Location).Path
}

$outputFile = Join-Path $baseDir $outputFileName

# Exclusions
$excludeFolderPatterns = @('\.git', '\.github', '\node_modules')
$excludeExtensions     = @('.docx', '.DS_Store')
$excludeFileNames      = @(
    'project_overview.txt'
    'project_overview.sh'
    'project_overview.bat'
    $outputFileName
    'TNPW1_overview.ps1'
    'TNPW1_overview.cmd'
    'overview.ps1'
    'overview.cmd'
    '.gitignore'
    '.gitattributes'
)

# UTF-8 without BOM
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Test-Excluded([string]$fullPath) {
    $relativePath = $fullPath.Substring($baseDir.Length)
    $fileName     = [System.IO.Path]::GetFileName($fullPath)
    $extension    = [System.IO.Path]::GetExtension($fullPath).ToLower()

    foreach ($pattern in $excludeFolderPatterns) {
        if ($relativePath -like "*$pattern*") { return $true }
    }
    if ($excludeExtensions -contains $extension) { return $true }
    if ($excludeFileNames -contains $fileName) { return $true }

    return $false
}

# Build ASCII tree recursively (folders first, then files)
function Build-Tree([string]$dir, [string]$prefix = "") {
    $children = Get-ChildItem -LiteralPath $dir -Force -ErrorAction SilentlyContinue |
        Where-Object { -not (Test-Excluded $_.FullName) } |
        Sort-Object @{Expression={$_.PSIsContainer}; Ascending=$false}, Name

    for ($i = 0; $i -lt $children.Count; $i++) {
        $child  = $children[$i]
        $isLast = ($i -eq $children.Count - 1)
        $branch = if ($isLast) { "\-- " } else { "|-- " }

        $script:treeLines.Add($prefix + $branch + $child.Name)

        if ($child.PSIsContainer) {
            $newPrefix = if ($isLast) { $prefix + "    " } else { $prefix + "|   " }
            Build-Tree $child.FullName $newPrefix
        }
    }
}

# Collect output
$lines = New-Object System.Collections.Generic.List[System.String]

$lines.Add($projectName)
$lines.Add("")
$lines.Add("Filetree:")
$lines.Add("")
$script:treeLines = New-Object System.Collections.Generic.List[System.String]
$script:treeLines.Add($baseDir)
Build-Tree $baseDir
$lines.AddRange($script:treeLines)
$lines.Add("")
$lines.Add("Obsah souboru:")
$lines.Add("")

$allFiles = Get-ChildItem -LiteralPath $baseDir -Recurse -File |
    Where-Object { -not (Test-Excluded $_.FullName) } |
    Sort-Object FullName

foreach ($file in $allFiles) {
    $lines.Add("Soubor: $($file.FullName)")
    $lines.Add("---")

    try {
        $text = [System.IO.File]::ReadAllText($file.FullName, $utf8)
        if ([string]::IsNullOrWhiteSpace($text)) {
            $lines.Add("[Empty file]")
        } else {
            # Normalize line endings to CRLF for the output
            $text = $text -replace "`r?`n", "`r`n"
            # Split and add without extra blank lines
            $textLines = $text -split "`r`n"
            foreach ($line in $textLines) {
                $lines.Add($line)
            }
        }
    } catch {
        $lines.Add("[Error reading file: $($_.Exception.Message)]")
    }

    $lines.Add("")
    $lines.Add("---")
    $lines.Add("")
}

# Write everything at once with UTF-8
$finalText = $lines -join "`r`n"
[System.IO.File]::WriteAllText($outputFile, $finalText, $utf8)

Write-Host "Done. Processed $($allFiles.Count) files."
Write-Host "Output: $outputFile"
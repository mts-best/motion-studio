#requires -Version 7.0
# Source files by Goulart / wger, CC BY-SA 4.0. See README.md for links.
[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$SourceDirectory = (Join-Path $PSScriptRoot '../downloads'),
    [string]$OutputDirectory = (Join-Path $PSScriptRoot '../build/clips')
)

$ErrorActionPreference = 'Stop'
$ffmpeg = (Get-Command ffmpeg -CommandType Application -ErrorAction Stop).Source
$ffprobe = (Get-Command ffprobe -CommandType Application -ErrorAction Stop).Source
$source = [IO.Path]::GetFullPath($SourceDirectory, $PWD.ProviderPath)
$target = [IO.Path]::GetFullPath($OutputDirectory, $PWD.ProviderPath)

$clips = @(
    @{ Name='squat'; Trim=@('-t','9.70'); Filter='crop=900:1080:410:0,scale=600:720,fps=30'; Crf=18; Width=600; Height=720; Frames=291 },
    @{ Name='curl'; Trim=@(); Filter='crop=848:1080:556:0,scale=-2:720,fps=30'; Crf=18; Width=566; Height=720; Frames=328 },
    @{ Name='raise'; Trim=@('-ss','1.15','-t','8.35'); Filter='scale=1008:-2,fps=30'; Crf=19; Width=1008; Height=568; Frames=250 }
)

foreach ($clip in $clips) {
    $file = $clip.Name + '.mp4'
    $src = Join-Path $source $file
    if ($src -eq (Join-Path $target $file)) { throw '请选择与原片不同的输出目录。' }
    if (-not (Test-Path -LiteralPath $src -PathType Leaf)) {
        throw "缺少原片 $src 。请按 README.md 中的链接和文件名准备三个视频。"
    }
}

$options = @('-an','-vcodec','libx264','-preset','veryfast','-g','12','-pix_fmt','yuv420p','-movflags','+faststart')
foreach ($clip in $clips) {
    $file = $clip.Name + '.mp4'
    $src = Join-Path $source $file
    $out = Join-Path $target $file
    if (-not $PSCmdlet.ShouldProcess($out, '生成或替换 MP4 并校验')) { continue }
    [IO.Directory]::CreateDirectory($target) | Out-Null
    $trim = $clip.Trim
    & $ffmpeg -v error -y -i $src @trim -vf $clip.Filter -crf $clip.Crf @options $out
    if ($LASTEXITCODE -ne 0) { throw "FFmpeg 转码失败 $file" }

    $info = & $ffprobe -v error -count_frames -show_entries 'stream=codec_name,width,height,nb_read_frames,r_frame_rate,duration' -of json $out
    if ($LASTEXITCODE -ne 0) { throw "FFprobe 检查失败 $file" }
    $streams = ($info | ConvertFrom-Json).streams
    $v = $streams[0]
    if ($streams.Count -ne 1 -or $v.codec_name -ne 'h264' -or $v.r_frame_rate -ne '30/1' -or
        $v.width -ne $clip.Width -or $v.height -ne $clip.Height -or [int]$v.nb_read_frames -ne $clip.Frames) {
        throw "$file 的编码、尺寸或帧数与仓库示例不符。请核对原片及 FFmpeg 版本。"
    }
    Write-Output "$file  $($v.width) × $($v.height)  $($v.nb_read_frames) 帧  $($v.duration) 秒"
}


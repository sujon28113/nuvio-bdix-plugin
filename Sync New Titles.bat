@echo off
setlocal
pushd "%~dp0"
if errorlevel 1 exit /b 1
node scripts\index-catalog.js --incremental --publish
set "sync_exit=%errorlevel%"
popd
exit /b %sync_exit%

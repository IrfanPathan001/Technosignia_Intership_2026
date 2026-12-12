@echo off
setlocal
set "MAVEN_VERSION=3.9.11"
set "MAVEN_HOME=%USERPROFILE%\.m2\portable-maven\apache-maven-%MAVEN_VERSION%"
set "MAVEN_CMD=%MAVEN_HOME%\bin\mvn.cmd"
if not exist "%MAVEN_CMD%" (
  echo Maven %MAVEN_VERSION% is not yet downloaded. Preparing it now...
  echo Downloading Maven. An internet connection is required for this first run.
  set "MAVEN_ZIP=%TEMP%\apache-maven-%MAVEN_VERSION%-bin.zip"
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $url='https://archive.apache.org/dist/maven/maven-3/%MAVEN_VERSION%/binaries/apache-maven-%MAVEN_VERSION%-bin.zip'; Invoke-WebRequest -Uri $url -OutFile $env:TEMP\apache-maven-%MAVEN_VERSION%-bin.zip; New-Item -ItemType Directory -Force -Path '%USERPROFILE%\.m2\portable-maven' | Out-Null; Expand-Archive -Path $env:TEMP\apache-maven-%MAVEN_VERSION%-bin.zip -DestinationPath '%USERPROFILE%\.m2\portable-maven' -Force"
  if errorlevel 1 exit /b 1
)
call "%MAVEN_CMD%" %*
exit /b %ERRORLEVEL%

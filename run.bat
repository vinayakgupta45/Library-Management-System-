@echo off
title Automated Library Management System
echo ====================================================================
echo  Automated Library Management System - Frontend Prototype
echo  Starting Spring Boot Application on Windows...
echo ====================================================================

REM Check if maven is in PATH or use downloaded portable Maven
set MAVEN_CMD=mvn
where mvn >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    if exist "C:\Users\Lenovo\apache-maven-3.9.16\bin\mvn.cmd" (
        set MAVEN_CMD=C:\Users\Lenovo\apache-maven-3.9.16\bin\mvn.cmd
    ) else (
        echo [ERROR] Maven not found! Please ensure Maven is installed.
        pause
        exit /b 1
    )
)

echo Using Maven: %MAVEN_CMD%
echo Compiling and running Spring Boot application...
echo When started, open your web browser at: http://localhost:8080
echo Press Ctrl+C in this terminal to stop the server.
echo.

%MAVEN_CMD% spring-boot:run
pause

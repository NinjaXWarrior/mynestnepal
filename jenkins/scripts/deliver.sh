#!/usr/bin/env sh

echo 'Building the application...'
set -x
pnpm run build
set +x

echo 'Exporting BUILD_ID=dontKillMe and Starting pm2 daemon...'
set -x
export BUILD_ID=dontKillMe
pm2 startup || true
set +x

echo 'Checking current directory...'
set -x
pwd
set +x

echo 'Starting the application with "pm2 start pnpm --name NestNepal -- start"...'
echo 'This will start the application if not started already and'
echo 'Keep the application running even after the Jenkins build completes.'
echo 'If the application is already running reload it using "pm2 reload NestNepal"...'

# Check if the app is already running with PM2
set -x
if ! pm2 list | grep "NestNepal"; then
    pm2 start pnpm --name "NestNepal" -- start
else
    pm2 reload NestNepal
fi
set +x

echo 'Saving current pm2 process list...'
sleep 2
set -x
pm2 save
set +x

echo 'Application is running.'
echo 'Visit https://nextdev.nestnepal.com to see your application in action.'

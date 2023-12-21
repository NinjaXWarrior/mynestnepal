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
current_dir=$(pwd)
echo "$current_dir"

echo 'Starting the application with "pm2 start pnpm --name NestNepal -- start"...'
echo 'This will start the application if not started already and'
echo 'Keep the application running even after the Jenkins build completes.'
echo 'If the application is already running, reload it using "pm2 reload NestNepal"...'

if [ "$(pm2 list | grep -c "NestNepal")" -eq 2 ]; then
    set -x
    pm2 reload NestNepal
    set +x
elif [ "$(pm2 list | grep -c "NestNepal")" -lt 2 ]; then
    set -x
    cd "$current_dir" || true
    pm2 start pnpm --name "NestNepal" -- start
    set +x
else
    set -x
    pm2 kill && pm2 startup && pm2 start pnpm --name "NestNepal" -- start
    set +x
fi
set +x

sleep 2
echo 'Saving current pm2 process list...'
set -x
pm2 save
set +x

echo 'Application is running.'
echo 'Visit https://nextdev.nestnepal.com to see your application in action.'

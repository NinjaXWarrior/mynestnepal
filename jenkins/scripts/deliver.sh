#!/usr/bin/env sh

echo 'Building the application...'
set -x
pnpm run build
set +x

echo 'Stopping the previous "forever start pnpm start" process if it exists...'
set -x
forever stopall || true
killall next-router-worker || true
set +x

echo 'Starting the application with "forever start pnpm start"...'
echo 'This will keep the application running even after the Jenkins build completes.'

echo 'Exporting BUILD_ID=dontKillMe'
set -x
export BUILD_ID=dontKillMe
forever start -o out.log -e err.log -l forever.log -a --minUptime 1000 --spinSleepTime 1000 -c "pnpm start" ./
sleep 1
set +x

echo 'Application is running.'
echo 'Visit https://nestnepal.com to see your application in action.'

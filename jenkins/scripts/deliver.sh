#!/usr/bin/env sh

echo 'Building the application...'
set -x
# command whmcsapi.sh
pnpm run build
set +x

echo 'pm2 shall have been handled from the pm2-jenkins service automatically'
echo 'starting the daemon for the pm2 for user jenkins...'

echo 'Checking current directory...'
set -x
echo $(pwd)
set +x

echo 'Starting the application with "pm2 start pnpm --name NestNepal -- start"...'
echo 'This will start the application if not started already and'
echo 'Keep the application running even after the Jenkins build completes.'
echo 'If the application is already running, reload it using "pm2 reload NestNepal"...'
echo 'If multiple instance of "NestNepal" pm2 processes are found delete them all'
echo 'and start a new one with "pm2 start pnpm --name NestNepal -- start"...'

if [ "$(pm2 list | grep -c "NestNepal")" -eq 1 ]; then
    echo 'Reloading "NestNepal"...'
    set -x
    export BUILD_ID=dontKillMe
    pm2 reload NestNepal --update-env
    set +x
elif [ "$(pm2 list | grep -c "NestNepal")" -lt 1 ]; then
    echo 'Starting "NestNepal"...'
    set -x
    export BUILD_ID=dontKillMe
    pm2 start pnpm --name "NestNepal" -- start --update-env
    set +x
else
    echo "Deleting all pm2 processes and Starting a new NestNepal process..."
    set -x
    pm2 delete all
    export BUILD_ID=dontKillMe
    pm2 start pnpm --name "NestNepal" -- start --update-env
    set +x
fi
set +x

sleep 2
echo 'Saving current pm2 process list so that this application could'
echo 'auto run on server restart using pm2-jenkins service...'
set -x
export BUILD_ID=dontKillMe
pm2 save --force
set +x

echo '#####################'
echo 'Only for Debugging...'
echo '#####################'
echo 'Checking is application is runing?'
echo 'pm2 list'
pm2 list
echo 'checking process for pm2 with ps -aux | grep pm2'
ps -aux | grep pm2
echo 'checking process for next with ps -aux | grep next'
ps -aux | grep next

echo 'Application is running.'
echo 'Visit https://nextdev.nestnepal.com to see your application in action.'
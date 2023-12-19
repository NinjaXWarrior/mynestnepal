#!/usr/bin/env sh

echo 'The following "pnpm run build" command builds your application for'
echo 'in the local "build" directory (i.e. within the'
echo '"/var/jenkins_home/workspace/NestNepal.com" directory),'
echo 'correctly bundles React in production mode and optimizes the build for'
echo 'the best performance.'
set -x
pnpm run build
[ ! -d "build/logs" ] && mkdir -p "build/logs"
set +x

echo 'The following "pnpm start" command runs your application in'
echo 'development mode and makes the application available for web browsing.'
echo 'The "pnpm start" command has a trailing ampersand so that the command runs'
echo 'as a background process (i.e. asynchronously). Otherwise, this command'
echo 'can pause running builds of CI/CD applications indefinitely. "pnpm start"'
echo 'is followed by another command that retrieves the process ID (PID) value'
echo 'of the previously run process (i.e. "pnpm start") and writes this value to'
echo 'the file ".pidfile".'
set -x
sh './kill.sh'
pnpm start &
sleep 1
echo $! > .pidfile
set +x

echo 'Now...'
echo 'Visit https://nestnepal.com to see your application in action.'

#!/usr/bin/env sh

echo 'The following command terminates the "pnpm start" process using its PID'
echo '(written to ".pidfile"), all of which were conducted when "deliver.sh"'
echo 'was executed.'

echo 'It also checks for the PID written to .servicepidfile for the service'
echo 'started from service daemon in case of server restart/reboot. and'
echo 'terminated if exists for next deployment.'
set -x
kill $(cat .pidfile)
[ -f ".servicepidfile" ] && kill $(cat .servicepidfile)
set +x

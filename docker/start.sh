#!/bin/bash

set -e

# Ensure MongoDB data directory exists
mkdir -p /data/db

# Start all application processes
exec supervisord -n -c /etc/supervisor/conf.d/app.conf

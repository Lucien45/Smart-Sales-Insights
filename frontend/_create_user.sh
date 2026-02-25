#!/usr/bin/env bash

curl -X POST http://localhost:3000/users/register \
    -H "Content-Type: application/json" \
    -d '{
        "mail": "savakalucien@gmail.com",
        "username": "Lucien",
        "password": "lucien",
        "type": "superuser"
    }'
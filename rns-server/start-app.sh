#!/bin/sh

export IDENTITY_PATH=~/.reticulum/messenger_id
export DATABASE_PATH=~/.reticulum/rns-messenger.db
export PORT=5000

python src/app.py

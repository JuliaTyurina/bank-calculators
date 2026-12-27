#!/bin/bash
read -r -s -p 'Новый пароль администратора (от 10 символов): ' password
echo
read -r -s -p 'Повторите пароль: ' repeat
echo
if [[ "$password" != "$repeat" ]]; then
  echo 'Пароли не совпадают.'
  exit 1
fi
printf '%s' "$password" | node password.js

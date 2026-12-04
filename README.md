# Grantel Bike — дашборд руководителя

Расчёт зарплаты: сотрудники, импорт табеля от зав. склада, Kaspi Pay, аванс, «выдать на руки».

## Деплой на Netlify
1. Netlify → Add new site → Import an existing project → GitHub → этот репозиторий. Настройки сборки не менять.
2. Site configuration → Environment variables → добавить `DASH_PASSWORD` (пароль для входа на сайт).
3. Deploys → Trigger deploy.

Данные хранятся в Netlify Blobs (хранилище `grantel-dashboard`), доступ только с паролем.
Резервная копия: вкладка «Люди» → «Скачать копию» / «Загрузить копию».

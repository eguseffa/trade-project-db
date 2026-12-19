# Trade APP

Учебный REST API проект, демонстрирующий взаимодействие веб-приложения на Node.js/Express с базой данных PostgreSQL через ORM Sequelize, запуск в Docker и автогенерацию документации в Swagger

Проект включает 8 сущностей: `ProductGroup`, `Brand`, `ProductModel`, `ProductSKU`, `Employee`, `Client`, `Sale` и `SaleItem` (с составным первичным ключом `IdSale`/`LineNo`).

![Trade APP DB schema](db-schema.png)

## Инструкции по установке

### Требования
* Docker и Docker Compose
* Node.js 20+ (для локальной разработки без контейнера)

### Запуск через Docker Compose
1. Клонируйте репозиторий и перейдите в папку проекта:
```bash
git clone [https://github.com/eguseffa/trade-project.git](https://github.com/eguseffa/trade-project.git)
cd trade-project
```
2. Убедитесь, что в корне проекта настроен файл `.env`, и запустите сервисы:
```bash
docker compose up -d --build
```
3. Проверьте статус контейнеров:
```bash
docker compose ps
```

### Локальная установка зависимостей
```bash
cd trade-app
npm install
```

## Использование

После запуска контейнеров:
* **API** доступно по адресу: `http://localhost:6868/api/`
* **Swagger UI (интерактивная документация):** `http://localhost:6868/api-docs/`
* **PostgreSQL** проброшен на порт хоста `5433`.

### Примеры запросов (PowerShell)
```powershell
# Название группы товара по ID модели 
Invoke-RestMethod -Method Get -Uri "http://localhost:6868/api/product-models/1/productgroupname"

# Модели по ID бренда 
Invoke-RestMethod -Method Get -Uri "http://localhost:6868/api/product-models/by-brand/1"

# Продажи по ID сотрудника 
Invoke-RestMethod -Method Get -Uri "http://localhost:6868/api/sales/by-employee/1"

# Клиенты со скидкой не менее 5% 
Invoke-RestMethod -Method Get -Uri "http://localhost:6868/api/clients/min-discount/5"
```

### Основные эндпоинты
* `/api/product-groups` — CRUD для групп товаров
* `/api/brands` — CRUD для брендов
* `/api/product-models` — CRUD + `by-brand/{idBrand}`, `{id}/productgroupname`, `{id}/productgroup`
* `/api/product-skus` — CRUD + `by-model/{idModel}`
* `/api/clients` — CRUD + `min-discount/{pct}`
* `/api/employees` — CRUD для сотрудников
* `/api/sales` — CRUD + `by-employee/{idEmployee}`
* `/api/sale-items` — CRUD + `by-sale/{idSale}`, `{idSale}/{lineNo}`

## Документация

Интерактивная спецификация генерируется автоматически с помощью `swagger-jsdoc` и `swagger-ui-express` и доступна по адресу `http://localhost:6868/api-docs/`.

## Вклад

1. Сделайте fork репозитория.
2. Создайте ветку для изменений (`git checkout -b feature/my-feature`).
3. Зафиксируйте изменения (`git commit -m "Add my feature"`).
4. Отправьте ветку и откройте Pull Request.

## Лицензия

Учебный проект (MIT License).

## Контактная информация

По вопросам и предложениям открывайте Issue в репозитории проекта.

## Благодарности

* [Express](https://expressjs.com/)
* [Sequelize](https://sequelize.org/)
* [Swagger UI Express](https://github.com/scottie1984/swagger-ui-express) & [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc)
* [Docker](https://www.docker.com/)
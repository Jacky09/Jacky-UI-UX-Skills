# Jacky UI/UX Skills

Переносимые инструкции для AI-агентов. Первый skill — `jacky-saas-layout`: компоновка SaaS личных кабинетов поверх UI-kit проекта, например shadcn/ui, shadcn-vue или PrimeVue. Runtime-зависимостей нет.

Правила задают порядок блоков, расположение заголовков, действий, фильтров и таблиц, размеры контейнеров и адаптивность. Внешний вид компонентов остаётся за выбранной библиотекой.

## Установка в Codex

Клонируйте репозиторий в отдельную папку. Пока он приватный, Git должен иметь доступ к Jacky09/Jacky-UI-UX-Skills:

```powershell
git clone https://github.com/Jacky09/Jacky-UI-UX-Skills.git
```

Из корня клона установите skill для одного проекта, подставив его путь:

```powershell
$skillTarget = 'C:\your-project\.agents\skills\jacky-saas-layout'
if (Test-Path -LiteralPath $skillTarget) { throw 'Skill уже установлен; сначала проверьте существующую копию.' }
New-Item -ItemType Directory -Path (Split-Path $skillTarget) -Force | Out-Null
Copy-Item -LiteralPath '.\skills\jacky-saas-layout' -Destination $skillTarget -Recurse
```

Для всех проектов замените первую строку на:

```powershell
$skillTarget = Join-Path $env:USERPROFILE '.agents\skills\jacky-saas-layout'
```

Codex загружает skills из `.agents/skills`; если новый skill не появился, перезапустите приложение. См. [официальные правила обнаружения skills](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills).

## Применение

```text
$jacky-saas-layout Проверь компоновку журнала событий. Предложи адресные исправления заголовка, фильтров и таблицы, сохрани компоненты и тему проекта.
```

Для реализации замените «Проверь» на «Собери» или «Исправь». Skill учитывает инструкции проекта и не требует определённого framework, сервера или трекера. В проекте с ограничением разрешённых skills включите его явно.

Основной файл: [SKILL.md](skills/jacky-saas-layout/SKILL.md). При переносе копируйте **весь каталог** `skills/jacky-saas-layout`, включая references и agents. При обновлении выполните `git pull --ff-only`, проверьте локальные изменения установленной копии и перенесите обновлённый каталог; установка не создаёт автоматическую подписку на обновления.

## Проверка пакета

```powershell
node scripts/check.mjs
```

Проверяются metadata, локальные ссылки, отсутствие привязки к проекту и копирование полного каталога в изолированную `.agents/skills`. Обнаружение в интерфейсе Codex и визуальная приёмка продукта проверяются отдельно.

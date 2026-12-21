# YouTube Shorts AI Commenter
## Автокомментарии к YouTube Shorts с локальным ИИ

**Shorts Ollama 1.2** · Chrome Extension · [Download ZIP / Скачать ZIP](https://github.com/xelsing1991-maker/shorts-ollama/archive/refs/heads/main.zip) · [Инструкция на русском](#установка-и-обновление)

Generate and publish **Russian-language comments on YouTube Shorts** using a local AI model. The Chrome extension uses the video title, up to six visible viewer comments and, optionally, one video frame. It does not process audio.

Connect **Ollama, LM Studio, llama.cpp, Jan** or a local OpenAI-compatible server. Choose a model, comment style, posting delay and video count. Turn off frame analysis for text-only models.

**Quick start.** Start your local server, unzip the download and open `chrome://extensions/`. Enable **Developer mode**, click **Load unpacked** and select the folder containing `manifest.json`. Open a Short and click the extension icon. Start with one video. Comments are posted publicly from the active channel without individual approval.

### Как работает расширение

**Shorts Ollama** генерирует и публикует комментарии на русском языке. Модель учитывает заголовок ролика, до шести видимых комментариев зрителей и, по желанию, один кадр видео. Для текстовых моделей можно отключить анализ кадра. Звук не обрабатывается.
![Меню Shorts Ollama с выбором модели, количества роликов и стиля](menu.png)

## Установка и обновление

1. Запустите локальный сервер моделей. Для быстрого старта установите [Ollama](https://ollama.com/download) и выполните `ollama pull qwen3.5:9b`.
2. Распакуйте архив расширения в постоянную папку.
3. Откройте `chrome://extensions/`, включите **Режим разработчика**, нажмите **Загрузить распакованное расширение** и выберите папку с `manifest.json`.
4. При обновлении замените файлы в прежней папке, перезагрузите расширение и обновите вкладку Shorts.

## Первый запуск

Откройте [YouTube Shorts](https://www.youtube.com/shorts/), проверьте текущий канал и нажмите значок расширения. Выберите источник и модель. Кнопка ↻ обновляет список.

| Источник | Локальный адрес по умолчанию |
| --- | --- |
| Ollama | `http://127.0.0.1:11434/api` |
| LM Studio | `http://127.0.0.1:1234/v1` |
| llama.cpp | `http://127.0.0.1:8080/v1` |
| Jan | `http://127.0.0.1:1337/v1` |

Для другого OpenAI-совместимого сервера выберите **Свой сервер**, укажите HTTP-адрес на localhost или 127.0.0.1 с портом и путём /v1, затем нажмите ↻. Нужны список моделей и потоковый Chat Completions без обязательного ключа API. Для текстовых моделей отключите **Учитывать кадр видео**.

- Укажите количество публикаций или выберите **Без лимита**. Пропущенные ролики не учитываются.
- Выберите стиль комментария и паузу в секундах. При нулевой паузе текст отправляется сразу после генерации.
- Нажмите **Запустить публикацию**. Настройки сохранятся. Оставьте вкладку видимой.
- Для остановки снова откройте меню и нажмите **Остановить**.

> Комментарии публикуются от имени текущего канала без ручного подтверждения каждого текста. Начните с одного ролика. Модель может ошибаться, а массовые публикации могут привести к ограничениям YouTube.

## Данные и диагностика

Расширение использует activeTab и scripting для работы с вкладкой. Настройки, пути роликов и тексты хранятся в chrome.storage.local. История записывается перед отправкой, поэтому при сбое ролик может быть пропущен при повторном запуске. Счётчик отражает появление текста в интерфейсе, видимость для других зрителей не гарантируется.

Если список пуст, проверьте сервер, порт и установленные модели. Если публикация остановилась, проверьте вход в YouTube и доступность обсуждений. Поддерживаются русский и английский интерфейсы. Изменения разметки YouTube могут нарушить работу.

В меню размещена реклама [VPN · @vpnzm_bot](https://t.me/vpnzm_bot). Расширение не добавляет эту ссылку в комментарии.

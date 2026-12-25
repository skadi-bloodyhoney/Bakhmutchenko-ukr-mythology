"""Навантажувальний сценарій «Української міфології».

Запуск лише проти власного сервера:
    pip install -r load-tests/requirements.txt
    locust -f load-tests/locustfile.py --host http://localhost:3000
Перед тестом підніміть ліміт запитів сервера: RATE_LIMIT_MAX=1000000.
Адресу сайту задає змінна FRONTEND_URL (типово http://localhost:4173, команда npm run preview).
"""
import os
import random

from locust import FastHttpUser, between, task

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:4173")
QUERIES = ["Мавка", "Перун", "Велес", "м", "русалка", "ліс"]


class Visitor(FastHttpUser):
    """Відкриває головну сторінку, а потім шукає об'єкти в каталозі."""

    wait_time = between(1, 3)

    def on_start(self):
        self.client.get(FRONTEND_URL + "/", name="Головна сторінка")

    @task(3)
    def search(self):
        self.client.get(
            "/api/mythological-objects",
            params={"search": random.choice(QUERIES)},
            name="GET /api/mythological-objects?search",
        )

    @task(1)
    def catalog(self):
        self.client.get("/api/mythological-objects")

    @task(1)
    def details(self):
        self.client.get(f"/api/mythological-objects/{random.randint(1, 6)}", name="GET /api/mythological-objects/:id")

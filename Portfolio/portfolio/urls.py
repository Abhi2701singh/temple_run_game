from django.urls import path
from . import views

app_name = "portfolio"

urlpatterns = [
    path("", views.index_view, name="index"),
    path("api/contact/", views.contact_submit_api, name="contact_api"),
    path("api/contact", views.contact_submit_api),
    path("api/assistant/", views.ai_assistant_api, name="assistant_api"),
    path("api/assistant", views.ai_assistant_api),
    path("api/github/", views.github_activity_api, name="github_api"),
    path("api/github", views.github_activity_api),
]

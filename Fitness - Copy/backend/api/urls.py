from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .views import (
    RegisterView, UserView, ProfileView,
    WorkoutViewSet, WaterLogViewSet, SleepLogViewSet,
    GoalViewSet, CompletedGoalViewSet,
    SummaryView, StreakView, HistoryView
)

router = DefaultRouter()
router.register("workouts", WorkoutViewSet, basename="workouts")
router.register("water", WaterLogViewSet, basename="water")
router.register("sleep", SleepLogViewSet, basename="sleep")
router.register("goals", GoalViewSet, basename="goals")
router.register("completed-goals", CompletedGoalViewSet, basename="completed-goals")

urlpatterns = [
    path("register/", RegisterView.as_view()),
    path("user/", UserView.as_view()),
    path("profile/", ProfileView.as_view()),

    path("summary/", SummaryView.as_view()),
    path("streak/", StreakView.as_view()),
    path("history/", HistoryView.as_view()),   # ⭐ CORRECT

    path("token/", TokenObtainPairView.as_view()),
    path("token/refresh/", TokenRefreshView.as_view()),

    path("", include(router.urls)),
]

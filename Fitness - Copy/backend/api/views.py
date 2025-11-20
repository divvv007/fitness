from rest_framework import generics, permissions, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser
from django.utils.timezone import now
from django.db.models import Sum
from django.contrib.auth.models import User

from .models import (
    UserProfile, Workout, WaterLog, SleepLog,
    Goal, CompletedGoal, Streak
)
from .serializers import (
    RegisterSerializer, UserSerializer, UserProfileSerializer,
    WorkoutSerializer, WaterLogSerializer, SleepLogSerializer,
    GoalSerializer, CompletedGoalSerializer, StreakSerializer
)


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer


class UserView(generics.RetrieveAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user


class ProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (MultiPartParser, FormParser)

    def get(self, request):
        profile, _ = UserProfile.objects.get_or_create(user=request.user)
        serializer = UserProfileSerializer(profile)
        return Response(serializer.data)

    def post(self, request):
        profile, _ = UserProfile.objects.get_or_create(user=request.user)

        serializer = UserProfileSerializer(
            profile,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)


class BaseUserOwnedViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class WorkoutViewSet(BaseUserOwnedViewSet):
    queryset = Workout.objects.all()
    serializer_class = WorkoutSerializer


class WaterLogViewSet(BaseUserOwnedViewSet):
    queryset = WaterLog.objects.all()
    serializer_class = WaterLogSerializer


class SleepLogViewSet(BaseUserOwnedViewSet):
    queryset = SleepLog.objects.all()
    serializer_class = SleepLogSerializer


class GoalViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = GoalSerializer

    def get_queryset(self):
        return Goal.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        goal = serializer.save()

        if goal.current_value >= goal.target_value:
            CompletedGoal.objects.create(
                user=goal.user,
                goal_type=goal.goal_type,
                description=goal.description,
                target_value=goal.target_value,
                completed_at=now()
            )
            goal.delete()


class CompletedGoalViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = CompletedGoalSerializer

    def get_queryset(self):
        return CompletedGoal.objects.filter(user=self.request.user)


class StreakView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        streak, _ = Streak.objects.get_or_create(user=request.user)
        return Response(StreakSerializer(streak).data)

    def post(self, request):
        streak, _ = Streak.objects.get_or_create(user=request.user)
        achieved = bool(request.data.get("achieved_today", False))
        streak.update_streak(achieved)
        return Response(StreakSerializer(streak).data)


class SummaryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        today = now().date()

        active_goals = Goal.objects.filter(user=user)
        active_goals_serialized = GoalSerializer(active_goals, many=True).data

        summary_data = {
            "total_workouts": Workout.objects.filter(user=user).count(),
            "total_calories": Workout.objects.filter(user=user).aggregate(
                Sum("calories_burned"))["calories_burned__sum"] or 0,
            "water_today": WaterLog.objects.filter(user=user, date=today).aggregate(
                Sum("glasses"))["glasses__sum"] or 0,
            "sleep_hours": SleepLog.objects.filter(user=user, date=today).aggregate(
                Sum("hours"))["hours__sum"] or 0,
            "active_goals": active_goals_serialized,
        }

        return Response(summary_data)


class HistoryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user

        workouts = Workout.objects.filter(user=user).order_by("-date")
        water = WaterLog.objects.filter(user=user).order_by("-date")
        sleep = SleepLog.objects.filter(user=user).order_by("-date")

        combined = []

        for w in workouts:
            combined.append({
                "id": w.id,
                "type": "workout",
                "workout_type": w.workout_type,
                "duration": w.duration,
                "calories_burned": w.calories_burned,
                "date": w.date,
            })

        for w in water:
            combined.append({
                "id": w.id,
                "type": "water",
                "glasses": w.glasses,
                "date": w.date,
            })

        for s in sleep:
            combined.append({
                "id": s.id,
                "type": "sleep",
                "hours": s.hours,
                "quality": s.quality,
                "date": s.date,
            })

        combined_sorted = sorted(combined, key=lambda x: x["date"], reverse=True)
        return Response(combined_sorted)

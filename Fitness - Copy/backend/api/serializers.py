from rest_framework import serializers
from django.contrib.auth.models import User
from .models import (
    UserProfile, Workout, WaterLog, SleepLog,
    Goal, CompletedGoal, Streak
)


# ⭐ REGISTER SERIALIZER
class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email'),
            password=validated_data['password']
        )


# ⭐ USER SERIALIZER
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']


# ⭐ USER PROFILE SERIALIZER
class UserProfileSerializer(serializers.ModelSerializer):
    bmi = serializers.SerializerMethodField()

    class Meta:
        model = UserProfile
        fields = [
            'age',
            'height',
            'weight',
            'fitness_level',
            'six_am_consent',
            'daily_category',
            'bmi',
        ]

    def get_bmi(self, obj):
        return obj.bmi()


# ⭐ WORKOUT SERIALIZER
class WorkoutSerializer(serializers.ModelSerializer):
    class Meta:
        model = Workout
        fields = "__all__"
        read_only_fields = ['user', 'date']


# ⭐ WATER LOG SERIALIZER
class WaterLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = WaterLog
        fields = "__all__"
        read_only_fields = ['user', 'date']


# ⭐ SLEEP LOG SERIALIZER
class SleepLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = SleepLog
        fields = "__all__"
        read_only_fields = ['user', 'date']


# ⭐ GOAL SERIALIZER
class GoalSerializer(serializers.ModelSerializer):
    progress = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Goal
        fields = [
            'id', 'goal_type', 'description',
            'target_value', 'current_value',
            'deadline', 'created_at', 'progress'
        ]
        read_only_fields = ['user', 'created_at', 'progress']

    def get_progress(self, obj):
        return obj.progress_percent()

    def create(self, validated_data):
        user = self.context['request'].user
        return Goal.objects.create(user=user, **validated_data)


# ⭐ COMPLETED GOAL SERIALIZER
class CompletedGoalSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompletedGoal
        fields = "__all__"
        read_only_fields = ['user', 'completed_at']


# ⭐ STREAK SERIALIZER
class StreakSerializer(serializers.ModelSerializer):
    class Meta:
        model = Streak
        fields = ['current_streak', 'longest_streak']
